# 📖 Detailed Setup Guide

## Step-by-Step Installation Instructions

### Part 1: Google Cloud Console Setup (15 minutes)

#### 1.1 Create Google Cloud Project

1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account
3. Click on the project dropdown at the top
4. Click "New Project"
5. Enter project name: `Fitness-Tracker-App`
6. Click "Create"

#### 1.2 Enable Required APIs

1. In the search bar, type "Google Fitness API"
2. Click on it and press "Enable"
3. Go back and search "Google+ API"
4. Enable it as well

#### 1.3 Configure OAuth Consent Screen

1. Go to "APIs & Services" → "OAuth consent screen"
2. Select "External" user type
3. Click "Create"
4. Fill in required fields:
   - **App name**: Fitness Tracker
   - **User support email**: Your email
   - **Developer contact**: Your email
5. Click "Save and Continue"

6. **Add Scopes** (Important):
   - Click "Add or Remove Scopes"
   - Search and add these scopes:
     ```
     https://www.googleapis.com/auth/fitness.activity.read
     https://www.googleapis.com/auth/fitness.heart_rate.read
     https://www.googleapis.com/auth/fitness.sleep.read
     https://www.googleapis.com/auth/fitness.body.read
     https://www.googleapis.com/auth/userinfo.profile
     https://www.googleapis.com/auth/userinfo.email
     ```
   - Click "Update"
   - Click "Save and Continue"

7. **Add Test Users** (Important for development):
   - Click "Add Users"
   - Enter your Gmail address
   - Click "Add"
   - Click "Save and Continue"

#### 1.4 Create OAuth 2.0 Credentials

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth 2.0 Client ID"
3. If prompted, configure consent screen (already done)
4. Choose "Web application"
5. Name it: `Fitness Tracker Web Client`
6. Under "Authorized redirect URIs":
   - Click "Add URI"
   - Enter: `http://localhost:8080/auth/callback`
7. Click "Create"
8. **IMPORTANT**: Copy your Client ID and Client Secret
   - Save them in a safe place
   - You'll need them for the `.env` file

### Part 2: MongoDB Setup (10 minutes)

#### Option A: Local MongoDB (Windows)

1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install with default settings
3. MongoDB will run on `mongodb://localhost:27017`

#### Option B: MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new cluster (choose free tier M0)
4. Wait for cluster to deploy (3-5 minutes)
5. Click "Connect"
6. Create database user:
   - Username: `fitnessapp`
   - Password: Generate or create your own (save it!)
7. Choose connection method: "Connect your application"
8. Copy the connection string
9. Replace `<password>` with your actual password
10. Replace `myFirstDatabase` with `fitness-tracker`

Example: `mongodb+srv://fitnessapp:yourpassword@cluster0.xxxxx.mongodb.net/fitness-tracker?retryWrites=true&w=majority`

### Part 3: Backend Setup (5 minutes)

1. **Open Terminal/PowerShell**

2. **Navigate to server folder:**
   ```powershell
   cd "c:\Users\vipul\OneDrive\Desktop\web dev\Collage projects\fitness\server"
   ```

3. **Install Dependencies:**
   ```powershell
   npm install
   ```

4. **Create `.env` file:**
   ```powershell
   Copy-Item .env.example .env
   ```

5. **Edit `.env` file with your credentials:**
   
   Open `.env` in any text editor and replace:
   ```env
   GOOGLE_CLIENT_ID=paste_your_client_id_here
   GOOGLE_CLIENT_SECRET=paste_your_client_secret_here
   REDIRECT_URI=http://localhost:5000/auth/callback
   MONGO_URI=paste_your_mongodb_connection_string_here
   JWT_SECRET=create_any_random_string_here_abc123xyz789
   PORT=5000
   CLIENT_URL=http://localhost:3000
   ```

   **Example `.env`:**
   ```env
   GOOGLE_CLIENT_ID=123456789-abcdefgh.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=GOCSPX-aBcDeFgHiJkLmNoPqRsTuVwXyZ
   REDIRECT_URI=http://localhost:8080/auth/callback
   MONGO_URI=mongodb://localhost:27017/fitness-tracker
   JWT_SECRET=mySuper$ecretKey2024!Fitness
   PORT=8080
   CLIENT_URL=http://localhost:3000
   ```

6. **Start Backend Server:**
   ```powershell
   npm run dev
   ```

   You should see:
   ```
   Server running on port 8080
   MongoDB Connected: localhost
   ```

### Part 4: Frontend Setup (5 minutes)

1. **Open a NEW Terminal/PowerShell window**

2. **Navigate to client folder:**
   ```powershell
   cd "c:\Users\vipul\OneDrive\Desktop\web dev\Collage projects\fitness\client"
   ```

3. **Install Dependencies:**
   ```powershell
   npm install
   ```

4. **Start Frontend:**
   ```powershell
   npm start
   ```

   Browser will automatically open `http://localhost:3000`

### Part 5: Testing the Application (10 minutes)

#### 5.1 Initial Testing

1. Browser should show the Login page
2. Click "Sign in with Google"
3. Select your Google account (must be in test users list)
4. Review permissions and click "Allow"
5. You'll be redirected to the Dashboard

#### 5.2 Common First-Time Issues

**No Data Showing?**
- Google Fit needs actual data to display
- Install Google Fit app on your phone
- Walk around for a bit
- Sync your device
- Click "Refresh Data" button

**Authentication Error?**
- Double-check Client ID and Secret in `.env`
- Ensure redirect URI matches exactly
- Verify your email is in test users list

### Part 6: Adding Test Data (Google Fit)

To see data in your dashboard:

#### Method 1: Using Phone
1. Install Google Fit app on Android/iOS
2. Complete setup and grant permissions
3. Walk around (at least 100 steps)
4. Wait 2-3 minutes for sync
5. Refresh your dashboard

#### Method 2: Using Web
1. Visit [Google Fit Web](https://fit.google.com/)
2. Manually add activities
3. Add sleep data
4. Refresh your dashboard

### Part 7: Development Tips

#### Running Both Servers

**Terminal 1 (Backend):**
```powershell
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```powershell
cd client
npm start
```

#### Stopping Servers
- Press `Ctrl + C` in each terminal

#### Viewing Logs
- Backend logs show in Terminal 1
- Frontend logs show in Terminal 2
- Browser console (F12) for frontend errors

### Part 8: Troubleshooting Guide

#### MongoDB Connection Failed
```
Error: connect ECONNREFUSED
```
**Solution:**
- Check if MongoDB service is running
- Verify connection string in `.env`
- For Atlas, check if IP is whitelisted (use 0.0.0.0/0 for testing)

#### Google OAuth Error
```
Error: invalid_client
```
**Solution:**
- Verify Client ID and Secret
- Check redirect URI spelling
- Ensure APIs are enabled

#### Port Already in Use
```
Error: EADDRINUSE: address already in use
```
**Solution:**
- Close other apps using ports 3000 or 8080
- Or change ports in `.env` and `package.json`

#### No Fitness Data
**Solution:**
- Check Google Fit app has data
- Verify scopes are approved
- Look at browser console for errors
- Try manual data entry in Google Fit

### Part 9: Project Demonstration Tips

For your college presentation:

1. **Show OAuth Flow**
   - Demonstrate secure login
   - Explain OAuth 2.0 concept

2. **Backend API**
   - Show Postman/Thunder Client testing
   - Explain JWT authentication
   - Show MongoDB data

3. **Frontend Features**
   - Responsive design
   - Real-time data fetching
   - Interactive charts

4. **Code Walkthrough**
   - Model-Controller pattern
   - React component architecture
   - API integration

5. **Security Features**
   - Environment variables
   - Token refresh mechanism
   - Protected routes

### Part 10: Common Questions & Answers

**Q: Can I deploy this online?**
A: Yes! Use:
- Frontend: Vercel, Netlify
- Backend: Heroku, Railway, Render
- Database: MongoDB Atlas

**Q: How to add more fitness metrics?**
A: Check Google Fit API docs for available data types and add new endpoints

**Q: Can multiple users use this?**
A: Yes! Each user has their own data. Just add more test users in Google Cloud Console

**Q: Is this production-ready?**
A: It's a solid foundation but needs:
- Better error handling
- Rate limiting
- Input validation
- Logging system

### Need Help?

Common resources:
- [Google Fit API Docs](https://developers.google.com/fit)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [React Documentation](https://react.dev/)

---

**Good luck with your college project! 🚀**
