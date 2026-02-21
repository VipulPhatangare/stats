# 🧪 API Testing Reference

Use this guide to test your API endpoints using tools like Postman, Thunder Client, or curl.

## Base URL
```
http://localhost:8080
```

---

## 📌 Authentication Endpoints

### 1. Get Google OAuth URL
```http
GET /auth/google
```

**Response:**
```json
{
  "url": "https://accounts.google.com/o/oauth2/v2/auth?..."
}
```

### 2. Get Current User (Protected)
```http
GET /auth/user
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "googleId": "123456789",
    "email": "user@gmail.com",
    "name": "John Doe",
    "picture": "https://..."
  }
}
```

### 3. Logout (Protected)
```http
POST /auth/logout
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "message": "Logged out successfully"
}
```

---

## 🏃‍♂️ Fitness Data Endpoints (All Protected)

### 1. Get Steps
```http
GET /api/steps
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "steps": 8750
}
```

### 2. Get Heart Rate
```http
GET /api/heartrate
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "heartRate": 72
}
```

### 3. Get Sleep Data
```http
GET /api/sleep
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "sleep": 7.5
}
```

### 4. Get Calories
```http
GET /api/calories
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "calories": 2340
}
```

### 5. Get All Fitness Data
```http
GET /api/all
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "steps": 8750,
  "heartRate": 72,
  "sleep": 7.5,
  "calories": 2340
}
```

---

## 🔑 Getting Your JWT Token

### Method 1: From Browser (Easy)
1. Login through the web app
2. Open Browser DevTools (F12)
3. Go to Console tab
4. Type: `localStorage.getItem('token')`
5. Copy the token value

### Method 2: From Response
- After OAuth callback, token is in URL parameter
- Or check Application/Storage tab in DevTools

---

## 📝 Using in Postman

### Setup:
1. Create new request
2. Select method (GET/POST)
3. Enter URL
4. Go to "Authorization" tab
5. Type: Bearer Token
6. Paste your JWT token

### Example Collection:

```json
{
  "info": {
    "name": "Fitness Tracker API",
    "_postman_id": "12345",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get Steps",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{base_url}}/api/steps",
          "host": ["{{base_url}}"],
          "path": ["api", "steps"]
        }
      }
    }
  ]
}
```

---

## 🧪 Using curl (Command Line)

### Get Steps
```bash
curl -X GET http://localhost:8080/api/steps \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Get All Data
```bash
curl -X GET http://localhost:8080/api/all \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## ⚠️ Error Responses

### 401 Unauthorized
```json
{
  "message": "No token, authorization denied"
}
```
**Solution**: Include valid JWT token in Authorization header

### 500 Server Error
```json
{
  "message": "Error fetching fitness data",
  "error": "Token has expired"
}
```
**Solution**: Token expired or invalid - login again

### 404 Not Found
```json
{
  "message": "Route not found"
}
```
**Solution**: Check endpoint URL spelling

---

## 🔍 Debugging Tips

### Check if Server is Running
```bash
curl http://localhost:8080
```
Should respond with:
```json
{
  "message": "Fitness Tracker API is running"
}
```

### Verify MongoDB Connection
- Check server console logs
- Should see: "MongoDB Connected: ..."

### Test Authentication Flow
1. Call GET /auth/google
2. Visit the returned URL
3. Complete OAuth
4. Get JWT token from redirect
5. Use token in subsequent requests

---

## 📊 Expected Data Ranges

- **Steps**: 0 - 30,000 (typical daily range)
- **Heart Rate**: 40 - 200 bpm (average resting: 60-100)
- **Sleep**: 0 - 12 hours
- **Calories**: 1,200 - 5,000 kcal (depends on activity)

If you see zeros, it means:
- No data in Google Fit for last 24 hours
- Need to add test data
- Scopes not properly authorized

---

## 🚀 Quick Test Script

Save as `test-api.sh` (Linux/Mac) or `test-api.ps1` (Windows):

```bash
#!/bin/bash
TOKEN="your_jwt_token_here"
BASE_URL="http://localhost:8080"

echo "Testing Steps..."
curl -s "$BASE_URL/api/steps" -H "Authorization: Bearer $TOKEN" | jq

echo "Testing Heart Rate..."
curl -s "$BASE_URL/api/heartrate" -H "Authorization: Bearer $TOKEN" | jq

echo "Testing Sleep..."
curl -s "$BASE_URL/api/sleep" -H "Authorization: Bearer $TOKEN" | jq

echo "Testing Calories..."
curl -s "$BASE_URL/api/calories" -H "Authorization: Bearer $TOKEN" | jq
```

---

Happy Testing! 🎉
