const { google } = require('googleapis');
const User = require('../models/User');
const { oauth2Client } = require('../config/googleAuth');

// Helper function to refresh token if expired
const refreshAccessToken = async (user) => {
  try {
    oauth2Client.setCredentials({
      refresh_token: user.refreshToken
    });

    const { credentials } = await oauth2Client.refreshAccessToken();
    
    // Update user tokens
    user.accessToken = credentials.access_token;
    user.tokenExpiry = new Date(credentials.expiry_date);
    await user.save();

    return credentials.access_token;
  } catch (error) {
    console.error('Token refresh error:', error);
    throw new Error('Failed to refresh token');
  }
};

// Helper function to get valid access token
const getValidAccessToken = async (userId) => {
  const user = await User.findById(userId);
  
  if (!user) {
    throw new Error('User not found');
  }

  // Check if token is expired
  const now = new Date();
  if (user.tokenExpiry && user.tokenExpiry <= now) {
    return await refreshAccessToken(user);
  }

  return user.accessToken;
};

// Helper to get time range (last 24 hours)
const getTimeRange = () => {
  const endTime = Date.now();
  const startTime = endTime - (24 * 60 * 60 * 1000); // 24 hours ago
  return { startTime, endTime };
};

module.exports = {
  refreshAccessToken,
  getValidAccessToken,
  getTimeRange
};
