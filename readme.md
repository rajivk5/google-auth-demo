# Node Auth Demo – Google Authentication

A backend authentication demo built using **Node.js, Express.js, MongoDB, and Google OAuth 2.0**.

This project demonstrates how to implement Google Sign-In, automatically register new users, manage authenticated sessions, and protect API routes using Passport.js.

## Features

- Google OAuth 2.0 authentication.
- Automatic user registration on first Google login.
- Existing user detection using Google ID.
- User profile storage in MongoDB.
- Session-based authentication using Express Session.
- MongoDB session storage using Connect Mongo.
- HTTP-only session cookies.
- Protected profile API.
- User logout functionality.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB ODM |
| Passport.js | Authentication middleware |
| Passport Google OAuth 2.0 | Google authentication strategy |
| Express Session | Session management |
| Connect Mongo | MongoDB session storage |
| Dotenv | Environment configuration |
| Nodemon | Development server |

## Project Structure

```text
google-auth-demo/
│
├── src/
│   ├── config/
│   │   ├── database.js
│   │   └── passport.js
│   │
│   ├── models/
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   └── auth.routes.js
│   │
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── readme.md
```

## Installation

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>

cd google-auth-demo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=3000

MONGO_URI=your_mongodb_atlas_connection_string

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

SESSION_SECRET=your_random_session_secret
```

**Important:** Never commit your `.env` file or expose your Google Client Secret.

### 4. Configure MongoDB Atlas

1. Create a MongoDB Atlas account.
2. Create a database cluster.
3. Create a database user.
4. Configure Network Access.
5. Copy your MongoDB connection string.
6. Add the connection string to `MONGO_URI`.

Database name:

```text
googleAuthDB
```

### 5. Configure Google OAuth

Open [Google Cloud Console](https://console.cloud.google.com/).

Follow these steps:

1. Create a Google Cloud project.
2. Configure Google Auth Platform branding.
3. Configure the audience and test users.
4. Create an OAuth Client ID.
5. Select Web Application.

Add the following authorized JavaScript origin:

```text
http://localhost:3000
```

Add the following authorized redirect URI:

```text
http://localhost:3000/auth/google/callback
```

Copy the generated Client ID and Client Secret into your `.env` file.

### 6. Start the application

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server will run at:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| GET | `/auth/google` | Start Google authentication |
| GET | `/auth/google/callback` | Handle Google OAuth callback |
| GET | `/auth/failed` | Authentication failure response |
| GET | `/auth/profile` | Get authenticated user profile |
| GET | `/auth/logout` | Logout authenticated user |

## Authentication Flow

```text
       User
        |
        v
  Google Login
        |
        v
  Google OAuth 2.0
        |
        v
  Google Authentication
        |
        v
  OAuth Callback
        |
        v
  Passport.js
        |
        v
  Check MongoDB User
        |
        v
  +------------------+
  | User Exists?     |
  +------------------+
       /       \
     Yes        No
      |          |
      v          v
   Login       Create User
      |          |
      +-----+----+
            |
            v
     Create Session
            |
            v
    HTTP-only Cookie
            |
            v
      Authenticated
```

## MongoDB User Schema

User information is stored in the `users` collection.

Example document:

```json
{
  "_id": "MongoDB ObjectId",
  "googleId": "google_unique_user_id",
  "name": "User Name",
  "email": "user@example.com",
  "profilePicture": "https://example.com/profile.jpg",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Session Management

This application uses session-based authentication.

- Express Session creates and manages user sessions.
- Connect Mongo stores session data in MongoDB.
- Passport serializes the user ID into the session.
- Passport deserializes the user from MongoDB on subsequent requests.
- The browser stores the session identifier in an HTTP-only cookie.

The session collection is:

```text
sessions
```

## Testing

After starting the server, test the following endpoints in your browser.

**1. Check server**

```text
http://localhost:3000/
```

**2. Login with Google**

```text
http://localhost:3000/auth/google
```

**3. Get authenticated profile**

```text
http://localhost:3000/auth/profile
```

**4. Logout**

```text
http://localhost:3000/auth/logout
```

**5. Verify authentication after logout**

```text
http://localhost:3000/auth/profile
```

Expected response:

```json
{
  "message": "Please login first"
}
```

HTTP Status: `401 Unauthorized`

## Security Notes

- Keep Google Client Secret inside environment variables.
- Never commit `.env` to GitHub.
- Use HTTPS in production.
- Set secure cookies in production.
- Use a strong session secret.
- Restrict MongoDB network access.
- Use CSRF protection where appropriate.
- Use POST for logout in production.

## Learning Objectives

This project helps understand:

1. OAuth 2.0 authentication.
2. Google authentication integration.
3. Passport.js strategies.
4. User registration and login workflows.
5. MongoDB user modelling.
6. Session-based authentication.
7. Cookies and HTTP-only cookies.
8. Serialization and deserialization.
9. Protected API routes.
10. Logout and session destruction.

## Future Improvements

- Build a frontend login and dashboard interface.
- Add profile management.
- Implement JWT-based authentication.
- Add role-based authorization.
- Add CSRF protection.
- Deploy the application.

---

**Project:** Node Auth Demo  
**Authentication Provider:** Google OAuth 2.0  
**Backend:** Node.js + Express.js  
**Database:** MongoDB Atlas  
**Authentication Strategy:** Passport.js + Express Session