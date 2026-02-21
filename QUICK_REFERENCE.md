# 🎯 Quick Reference Guide

## 🚀 Quick Start Commands

### Start Everything (Windows)
```powershell
# Run this in PowerShell from project root
.\start.ps1
```

### Manual Start

**Terminal 1 - Backend:**
```bash
cd server
npm install
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm install
npm start
```

---

## 📂 Project Overview

```
fitness/
├── client/          # React Frontend (Port 3000)
├── server/          # Express Backend (Port 5000)
├── README.md        # Main documentation
├── SETUP_GUIDE.md   # Detailed setup instructions
└── API_TESTING.md   # API endpoint reference
```

---

## 🔑 Essential URLs

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8080
- **MongoDB**: mongodb://localhost:27017/fitness-tracker
- **Google Cloud Console**: https://console.cloud.google.com/

---

## 📋 Required Environment Variables

Create `server/.env` with:

```env
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
REDIRECT_URI=http://localhost:8080/auth/callback
MONGO_URI=mongodb://localhost:27017/fitness-tracker
JWT_SECRET=any_random_string
PORT=8080
CLIENT_URL=http://localhost:3000
```

---

## 🎨 Features Checklist

- ✅ Google OAuth 2.0 Login
- ✅ JWT Authentication
- ✅ Automatic Token Refresh
- ✅ Fetch Steps from Google Fit
- ✅ Fetch Heart Rate
- ✅ Fetch Sleep Data
- ✅ Fetch Calories Burned
- ✅ Interactive Dashboard
- ✅ Data Visualization (Charts)
- ✅ Responsive Design
- ✅ MongoDB Data Storage

---

## 🐛 Common Issues & Quick Fixes

### MongoDB Connection Error
```bash
# Start MongoDB service (Windows)
net start MongoDB

# Or use MongoDB Atlas (cloud)
```

### Port Already in Use
```powershell
# Kill process on port 5000
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# Kill process on port 3000
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

### No Fitness Data Showing
1. Install Google Fit app on phone
2. Walk around to generate data
3. Wait 2-3 minutes for sync
4. Click "Refresh Data" in dashboard

### Google OAuth Error
- Verify credentials in `.env`
- Check redirect URI matches exactly
- Add your email to test users in Google Cloud Console

---

## 📦 Tech Stack Summary

| Component | Technology |
|-----------|-----------|
| Frontend | React.js |
| Backend | Node.js + Express |
| Database | MongoDB |
| Auth | Google OAuth 2.0 + JWT |
| Charts | Recharts |
| API | Google Fit REST API |

---

## 🧪 API Endpoints Reference

### Authentication
- `GET /auth/google` - Get OAuth URL
- `GET /auth/callback` - OAuth callback
- `GET /auth/user` - Get current user (Protected)
- `POST /auth/logout` - Logout (Protected)

### Fitness Data (All Protected)
- `GET /api/steps` - Get step count
- `GET /api/heartrate` - Get heart rate
- `GET /api/sleep` - Get sleep duration
- `GET /api/calories` - Get calories burned
- `GET /api/all` - Get all data at once

---

## 📝 Development Workflow

1. **Setup Phase**
   - Configure Google Cloud Console
   - Setup MongoDB
   - Install dependencies
   - Configure `.env`

2. **Development Phase**
   - Run backend: `cd server && npm run dev`
   - Run frontend: `cd client && npm start`
   - Test in browser

3. **Testing Phase**
   - Login with Google
   - Generate fitness data
   - Verify dashboard updates

4. **Demonstration Phase**
   - Prepare presentation
   - Showcase features
   - Explain architecture

---

## 🎓 For College Presentation

### Key Points to Highlight:
1. **OAuth 2.0 Implementation** - Industry standard authentication
2. **RESTful API Design** - Clean, organized endpoints
3. **JWT Security** - Token-based session management
4. **MERN Stack** - Full-stack JavaScript development
5. **Third-party API Integration** - Google Fit API
6. **Responsive UI** - Works on all devices

### Demo Flow:
1. Show login page
2. Authenticate with Google
3. Display dashboard with real data
4. Explain data flow (Frontend → Backend → Google Fit)
5. Show MongoDB data storage
6. Demonstrate token refresh
7. Show responsive design on mobile

---

## 📚 Documentation Files

- **README.md** - Overview and basic setup
- **SETUP_GUIDE.md** - Detailed step-by-step instructions
- **API_TESTING.md** - API endpoints and testing guide
- **QUICK_REFERENCE.md** - This file (quick access to everything)

---

## 🌟 Cool Features to Mention

1. **Automatic Token Refresh** - Seamless user experience
2. **Data Persistence** - MongoDB stores historical data
3. **Real-time Updates** - Fetch latest data on demand
4. **Secure Storage** - Encrypted tokens in database
5. **Error Handling** - Graceful error messages
6. **Loading States** - User-friendly feedback

---

## 🔄 Git Commands (Optional)

```bash
# Initialize repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Fitness Tracker MERN app"

# Add remote (GitHub)
git remote add origin YOUR_REPO_URL
git push -u origin main
```

---

## 📞 Support Resources

- [Google Fit API Docs](https://developers.google.com/fit/rest)
- [MongoDB Docs](https://docs.mongodb.com/)
- [React Docs](https://react.dev/)
- [Express Docs](https://expressjs.com/)
- [OAuth 2.0 Guide](https://oauth.net/2/)

---

## ✅ Pre-Deployment Checklist

- [ ] All dependencies installed
- [ ] `.env` file configured correctly
- [ ] MongoDB running
- [ ] Google Cloud credentials valid
- [ ] Test user added in Google Cloud Console
- [ ] Both servers running without errors
- [ ] Successfully logged in at least once
- [ ] Fitness data displaying correctly

---

**Last Updated**: February 2026
**Version**: 1.0.0
**Status**: Ready for Demo 🎉
