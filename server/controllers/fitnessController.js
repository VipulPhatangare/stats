const { google } = require('googleapis');
const { oauth2Client } = require('../config/googleAuth');
const { getValidAccessToken, getTimeRange } = require('../services/googleFitService');
const FitnessData = require('../models/FitnessData');

// Get step count
const getSteps = async (req, res) => {
  try {
    const accessToken = await getValidAccessToken(req.user._id);
    oauth2Client.setCredentials({ access_token: accessToken });

    const fitness = google.fitness({ version: 'v1', auth: oauth2Client });
    const { startTime, endTime } = getTimeRange();

    // Try without specific dataSourceId to get all available sources
    const response = await fitness.users.dataset.aggregate({
      userId: 'me',
      requestBody: {
        aggregateBy: [{
          dataTypeName: 'com.google.step_count.delta'
        }],
        bucketByTime: { durationMillis: 86400000 }, // 1 day
        startTimeMillis: startTime,
        endTimeMillis: endTime
      }
    });

    let totalSteps = 0;
    if (response.data.bucket && response.data.bucket.length > 0) {
      response.data.bucket.forEach(bucket => {
        if (bucket.dataset && bucket.dataset[0] && bucket.dataset[0].point) {
          bucket.dataset[0].point.forEach(point => {
            if (point.value && point.value[0]) {
              totalSteps += point.value[0].intVal || 0;
            }
          });
        }
      });
    }

    console.log(`✓ Steps fetched: ${totalSteps}`);

    // Save to database
    await FitnessData.findOneAndUpdate(
      { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
      { steps: totalSteps },
      { upsert: true, new: true }
    );

    res.json({ steps: totalSteps });
  } catch (error) {
    // Handle datasource not found error (no Google Fit data)
    if (error.code === 403) {
      console.log('ℹ No step data available in Google Fit');
      await FitnessData.findOneAndUpdate(
        { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
        { steps: 0 },
        { upsert: true, new: true }
      );
      return res.json({ steps: 0 });
    }
    console.error('✗ Error fetching steps:', error.message);
    res.status(500).json({ message: 'Error fetching step data', error: error.message });
  }
};

// Get heart rate
const getHeartRate = async (req, res) => {
  try {
    const accessToken = await getValidAccessToken(req.user._id);
    oauth2Client.setCredentials({ access_token: accessToken });

    const fitness = google.fitness({ version: 'v1', auth: oauth2Client });
    const endTime = Date.now();
    const startTime = endTime - (7 * 24 * 60 * 60 * 1000); // Last 7 days

    // Try to fetch heart rate data without specifying dataSourceId
    const response = await fitness.users.dataset.aggregate({
      userId: 'me',
      requestBody: {
        aggregateBy: [{
          dataTypeName: 'com.google.heart_rate.bpm'
        }],
        bucketByTime: { durationMillis: 86400000 }, // 1 day buckets
        startTimeMillis: startTime,
        endTimeMillis: endTime
      }
    });

    let totalHeartRate = 0;
    let count = 0;

    if (response.data.bucket && response.data.bucket.length > 0) {
      response.data.bucket.forEach(bucket => {
        if (bucket.dataset && bucket.dataset[0] && bucket.dataset[0].point) {
          bucket.dataset[0].point.forEach(point => {
            if (point.value && point.value[0]) {
              const hrValue = point.value[0].fpVal || 0;
              if (hrValue > 0) {
                totalHeartRate += hrValue;
                count++;
              }
            }
          });
        }
      });
    }

    const avgHeartRate = count > 0 ? Math.round(totalHeartRate / count) : 0;
    console.log(`✓ Heart rate fetched: ${avgHeartRate} bpm (${count} readings from last 7 days)`);

    // Save to database
    await FitnessData.findOneAndUpdate(
      { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
      { heartRate: avgHeartRate },
      { upsert: true, new: true }
    );

    res.json({ heartRate: avgHeartRate });
  } catch (error) {
    // Handle datasource not found error (no Google Fit data)
    if (error.code === 403) {
      console.log('ℹ Heart rate aggregate failed, trying direct data source query...');
      
      // Try alternative method: list and read from data sources directly
      try {
        const fitness = google.fitness({ version: 'v1', auth: oauth2Client });
        const endTime = Date.now();
        const startTime = endTime - (7 * 24 * 60 * 60 * 1000);
        
        // List available heart rate data sources
        const sources = await fitness.users.dataSources.list({
          userId: 'me',
          dataTypeName: 'com.google.heart_rate.bpm'
        });
        
        console.log(`  Found ${sources.data.dataSource?.length || 0} heart rate data sources`);
        
        if (sources.data.dataSource && sources.data.dataSource.length > 0) {
          let allHeartRates = [];
          
          // Try each data source
          for (const source of sources.data.dataSource) {
            try {
              const dataSourceId = source.dataStreamId;
              console.log(`  Trying source: ${source.dataStreamName || dataSourceId}`);
              
              const dataset = await fitness.users.dataSources.datasets.get({
                userId: 'me',
                dataSourceId: dataSourceId,
                datasetId: `${startTime * 1000000}-${endTime * 1000000}`
              });
              
              if (dataset.data.point && dataset.data.point.length > 0) {
                dataset.data.point.forEach(point => {
                  if (point.value && point.value[0]) {
                    const hrValue = point.value[0].fpVal || 0;
                    if (hrValue > 30 && hrValue < 250) { // Filter invalid values
                      allHeartRates.push(hrValue);
                    }
                  }
                });
              }
            } catch (sourceError) {
              console.log(`  Source failed: ${sourceError.message}`);
            }
          }
          
          if (allHeartRates.length > 0) {
            const avgHeartRate = Math.round(allHeartRates.reduce((a, b) => a + b, 0) / allHeartRates.length);
            console.log(`✓ Heart rate from direct sources: ${avgHeartRate} bpm (${allHeartRates.length} readings)`);
            
            await FitnessData.findOneAndUpdate(
              { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
              { heartRate: avgHeartRate },
              { upsert: true, new: true }
            );
            
            return res.json({ heartRate: avgHeartRate });
          }
        }
      } catch (fallbackError) {
        console.log('  Alternative method failed:', fallbackError.message);
      }
      
      console.log('ℹ No heart rate data found');
      await FitnessData.findOneAndUpdate(
        { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
        { heartRate: 0 },
        { upsert: true, new: true }
      );
      return res.json({ heartRate: 0 });
    }
    console.error('✗ Error fetching heart rate:', error.message);
    res.status(500).json({ message: 'Error fetching heart rate data', error: error.message });
  }
};

// Get sleep data
const getSleep = async (req, res) => {
  try {
    const accessToken = await getValidAccessToken(req.user._id);
    oauth2Client.setCredentials({ access_token: accessToken });

    const fitness = google.fitness({ version: 'v1', auth: oauth2Client });
    const { startTime, endTime } = getTimeRange();

    const response = await fitness.users.dataset.aggregate({
      userId: 'me',
      requestBody: {
        aggregateBy: [{
          dataTypeName: 'com.google.sleep.segment'
        }],
        bucketByTime: { durationMillis: 86400000 },
        startTimeMillis: startTime,
        endTimeMillis: endTime
      }
    });

    let totalSleepMinutes = 0;

    if (response.data.bucket && response.data.bucket.length > 0) {
      response.data.bucket.forEach(bucket => {
        if (bucket.dataset && bucket.dataset[0] && bucket.dataset[0].point) {
          bucket.dataset[0].point.forEach(point => {
            const start = parseInt(point.startTimeNanos) / 1000000;
            const end = parseInt(point.endTimeNanos) / 1000000;
            totalSleepMinutes += (end - start) / 60000; // Convert to minutes
          });
        }
      });
    }

    const sleepHours = (totalSleepMinutes / 60).toFixed(1);
    console.log(`✓ Sleep fetched: ${sleepHours} hours`);

    // Save to database
    await FitnessData.findOneAndUpdate(
      { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
      { sleep: parseFloat(sleepHours) },
      { upsert: true, new: true }
    );

    res.json({ sleep: parseFloat(sleepHours) });
  } catch (error) {
    // Handle datasource not found error (no Google Fit data)
    if (error.code === 403) {
      console.log('ℹ No sleep data available in Google Fit');
      await FitnessData.findOneAndUpdate(
        { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
        { sleep: 0 },
        { upsert: true, new: true }
      );
      return res.json({ sleep: 0 });
    }
    console.error('✗ Error fetching sleep data:', error.message);
    res.status(500).json({ message: 'Error fetching sleep data', error: error.message });
  }
};

// Get calories burned
const getCalories = async (req, res) => {
  try {
    const accessToken = await getValidAccessToken(req.user._id);
    oauth2Client.setCredentials({ access_token: accessToken });

    const fitness = google.fitness({ version: 'v1', auth: oauth2Client });
    const { startTime, endTime } = getTimeRange();

    // Try without specific dataSourceId to get all available sources
    const response = await fitness.users.dataset.aggregate({
      userId: 'me',
      requestBody: {
        aggregateBy: [{
          dataTypeName: 'com.google.calories.expended'
        }],
        bucketByTime: { durationMillis: 86400000 },
        startTimeMillis: startTime,
        endTimeMillis: endTime
      }
    });

    let totalCalories = 0;

    if (response.data.bucket && response.data.bucket.length > 0) {
      response.data.bucket.forEach(bucket => {
        if (bucket.dataset && bucket.dataset[0] && bucket.dataset[0].point) {
          bucket.dataset[0].point.forEach(point => {
            if (point.value && point.value[0]) {
              totalCalories += point.value[0].fpVal || 0;
            }
          });
        }
      });
    }

    console.log(`✓ Calories fetched: ${Math.round(totalCalories)} kcal`);

    // Save to database
    await FitnessData.findOneAndUpdate(
      { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
      { calories: Math.round(totalCalories) },
      { upsert: true, new: true }
    );

    res.json({ calories: Math.round(totalCalories) });
  } catch (error) {
    // Handle datasource not found error (no Google Fit data)
    if (error.code === 403) {
      console.log('ℹ No calorie data available in Google Fit');
      await FitnessData.findOneAndUpdate(
        { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
        { calories: 0 },
        { upsert: true, new: true }
      );
      return res.json({ calories: 0 });
    }
    console.error('✗ Error fetching calories:', error.message);
    res.status(500).json({ message: 'Error fetching calorie data', error: error.message });
  }
};

// Get blood oxygen (SpO2)
const getBloodOxygen = async (req, res) => {
  try {
    const accessToken = await getValidAccessToken(req.user._id);
    oauth2Client.setCredentials({ access_token: accessToken });

    const fitness = google.fitness({ version: 'v1', auth: oauth2Client });
    const endTime = Date.now();
    const startTime = endTime - (7 * 24 * 60 * 60 * 1000); // Last 7 days

    const response = await fitness.users.dataset.aggregate({
      userId: 'me',
      requestBody: {
        aggregateBy: [{
          dataTypeName: 'com.google.oxygen_saturation'
        }],
        bucketByTime: { durationMillis: 86400000 },
        startTimeMillis: startTime,
        endTimeMillis: endTime
      }
    });

    let totalSpO2 = 0;
    let count = 0;

    if (response.data.bucket && response.data.bucket.length > 0) {
      response.data.bucket.forEach(bucket => {
        if (bucket.dataset && bucket.dataset[0] && bucket.dataset[0].point) {
          bucket.dataset[0].point.forEach(point => {
            if (point.value && point.value[0]) {
              const spO2Value = point.value[0].fpVal || 0;
              if (spO2Value > 0 && spO2Value <= 100) {
                totalSpO2 += spO2Value;
                count++;
              }
            }
          });
        }
      });
    }

    const avgSpO2 = count > 0 ? Math.round(totalSpO2 / count) : 0;
    console.log(`✓ Blood oxygen fetched: ${avgSpO2}% (${count} readings from last 7 days)`);

    // Save to database
    await FitnessData.findOneAndUpdate(
      { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
      { bloodOxygen: avgSpO2 },
      { upsert: true, new: true }
    );

    res.json({ bloodOxygen: avgSpO2 });
  } catch (error) {
    if (error.code === 403) {
      console.log('ℹ No blood oxygen data available in Google Fit');
      await FitnessData.findOneAndUpdate(
        { userId: req.user._id, date: new Date().setHours(0, 0, 0, 0) },
        { bloodOxygen: 0 },
        { upsert: true, new: true }
      );
      return res.json({ bloodOxygen: 0 });
    }
    console.error('✗ Error fetching blood oxygen data:', error.message);
    res.status(500).json({ message: 'Error fetching blood oxygen data', error: error.message });
  }
};

// Get all fitness data at once
const getAllFitnessData = async (req, res) => {
  try {
    // Fetch all data in parallel
    const [stepsData, heartRateData, sleepData, caloriesData, bloodOxygenData] = await Promise.allSettled([
      getSteps(req, { json: () => {} }),
      getHeartRate(req, { json: () => {} }),
      getSleep(req, { json: () => {} }),
      getCalories(req, { json: () => {} }),
      getBloodOxygen(req, { json: () => {} })
    ]);

    // Get latest from database
    const fitnessData = await FitnessData.findOne({
      userId: req.user._id,
      date: new Date().setHours(0, 0, 0, 0)
    });

    res.json({
      steps: fitnessData?.steps || 0,
      heartRate: fitnessData?.heartRate || 0,
      sleep: fitnessData?.sleep || 0,
      calories: fitnessData?.calories || 0,
      bloodOxygen: fitnessData?.bloodOxygen || 0
    });
  } catch (error) {
    console.error('Error fetching fitness data:', error);
    res.status(500).json({ message: 'Error fetching fitness data' });
  }
};

module.exports = {
  getSteps,
  getHeartRate,
  getSleep,
  getCalories,
  getBloodOxygen,
  getAllFitnessData
};
