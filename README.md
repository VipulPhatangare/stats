# 🏃‍♂️ Fitness Tracker - Google Fit Integration

A full-stack MERN application that integrates with Google Fit API using OAuth 2.0 to track and display fitness data including steps, heart rate, sleep, and calories burned.

## 📋 Features

- **Google OAuth 2.0 Authentication** - Secure login with Google
- **Real-time Fitness Data** - Fetch data from Google Fit API
- **Interactive Dashboard** - Beautiful UI with data visualization
- **JWT Session Management** - Secure API routes
- **Automatic Token Refresh** - Handles expired tokens seamlessly
- **Responsive Design** - Works on desktop and mobile

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Google APIs (OAuth 2.0 & Fitness API)
- JWT for authentication
- Axios for HTTP requests

### Frontend
- React.js
- Recharts for data visualization
- Axios for API calls
- CSS3 for styling

## 📁 Project Structure

```
fitness/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── FitnessCard.js
│   │   │   └── Chart.js
│   │   ├── services/      # API services
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── server/                # Express backend
│   ├── config/           # Configuration files
│   │   ├── database.js
│   │   └── googleAuth.js
│   ├── controllers/      # Route controllers
│   │   ├── authController.js
│   │   └── fitnessController.js
│   ├── middleware/       # Custom middleware
│   │   └── auth.js
│   ├── models/          # MongoDB models
│   │   ├── User.js
│   │   └── FitnessData.js
│   ├── routes/          # API routes
│   │   ├── authRoutes.js
│   │   └── fitnessRoutes.js
│   ├── services/        # Business logic
│   │   └── googleFitService.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Google Cloud Console account
- Google Fit app installed on your phone (for testing)

### 1. Google Cloud Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the following APIs:
   - Google Fitness API
   - Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Configure OAuth consent screen:
   - Add app name, email
   - Add scopes:
     - `.../auth/fitness.activity.read`
     - `.../auth/fitness.heart_rate.read`
     - `.../auth/fitness.sleep.read`
     - `.../auth/fitness.body.read`
     - `.../auth/userinfo.profile`
     - `.../auth/userinfo.email`
6. Create OAuth 2.0 Client ID:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:8080/auth/callback`
7. Save your **Client ID** and **Client Secret**

### 2. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB locally and start service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Replace password in connection string

### 3. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials
# Add your Google Client ID, Secret, and MongoDB URI
```

**Edit `.env` file:**
```env
GOOGLE_CLIENT_ID=your_actual_client_id
GOOGLE_CLIENT_SECRET=your_actual_client_secret
REDIRECT_URI=http://localhost:8080/auth/callback
MONGO_URI=mongodb://localhost:27017/fitness-tracker
JWT_SECRET=your_random_secret_key_here
PORT=8080
CLIENT_URL=http://localhost:3000
```

### 4. Frontend Setup

```bash
# Navigate to client directory
cd ../client

# Install dependencies
npm install
```

### 5. Run the Application

**Start Backend (Terminal 1):**
```bash
cd server
npm run dev
```
Backend will run on `http://localhost:8080`

**Start Frontend (Terminal 2):**
```bash
cd client
npm start
```
Frontend will run on `http://localhost:3000`

## 🔑 API Endpoints

### Authentication Routes
- `GET /auth/google` - Get Google OAuth URL
- `GET /auth/callback` - Handle OAuth callback
- `GET /auth/user` - Get current user (Protected)
- `POST /auth/logout` - Logout user (Protected)

### Fitness Data Routes (All Protected)
- `GET /api/steps` - Get step count
- `GET /api/heartrate` - Get heart rate data
- `GET /api/sleep` - Get sleep duration
- `GET /api/calories` - Get calories burned
- `GET /api/all` - Get all fitness data at once

## 📱 Usage

1. Open `http://localhost:3000` in your browser
2. Click "Sign in with Google"
3. Authorize the app to access your Google Fit data
4. View your fitness dashboard with:
   - Total steps
   - Average heart rate
   - Sleep duration
   - Calories burned
   - Visual chart

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **Protected Routes** - Middleware verification
- **Token Refresh** - Automatic refresh of expired tokens
- **Environment Variables** - Sensitive data not exposed
- **CORS Configuration** - Controlled access
- **Password Hashing** - (If implementing custom auth)

## 📊 Data Storage

User data and fitness metrics are stored in MongoDB:
- **Users Collection** - Google ID, email, name, tokens
- **FitnessData Collection** - Daily fitness metrics with timestamps

## 🐛 Troubleshooting

### Issue: "Failed to fetch fitness data"
- **Solution**: Make sure you have Google Fit app installed and have some fitness data
- Enable fitness tracking on your device

### Issue: "Authentication failed"
- **Solution**: Check your Google Cloud credentials in .env
- Verify redirect URI matches exactly

### Issue: "MongoDB connection error"
- **Solution**: Ensure MongoDB is running
- Check connection string in .env

### Issue: "No fitness data showing"
- **Solution**: The app fetches data from last 24 hours
- Make sure you have recorded activity in Google Fit
- Try walking with your phone or using a fitness tracker synced to Google Fit

## 📝 Notes for College Project

### Key Highlights for Presentation:
1. **Full-stack Implementation** - MERN stack
2. **OAuth 2.0 Integration** - Industry-standard authentication
3. **RESTful API Design** - Clean, organized endpoints
4. **Secure Data Handling** - JWT, token refresh
5. **Modern UI/UX** - Responsive, interactive dashboard
6. **Real-world API Integration** - Google Fit API

### Possible Improvements:
- Add historical data charts (weekly/monthly)
- Implement goal setting features
- Add social sharing functionality
- Create workout recommendations
- Add push notifications
- Implement data export (CSV/PDF)

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Created as a college project demonstrating full-stack development with third-party API integration.

## 🙏 Acknowledgments

- Google Fit API Documentation
- MongoDB Documentation
- React Documentation
- Express.js Documentation

---

**Important**: Remember to add test users in Google Cloud Console OAuth consent screen during development phase!
