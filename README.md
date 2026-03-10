# Hono Google Authentication

A modern web application built with Hono framework that provides Google OAuth authentication with JWT token management and SQLite database integration.

## Features

- 🔐 **Google OAuth Authentication** - Secure sign-in with Google account
- 🎫 **JWT Token Management** - Access and refresh token system
- 🗄️ **SQLite Database** - User data storage with Drizzle ORM
- 🚀 **TypeScript Support** - Full type safety and development experience
- ⚡ **Hono Framework** - Fast, modern web framework
- 🔄 **Token Refresh** - Automatic token renewal system

## Tech Stack

- **Backend**: Hono.js
- **Database**: SQLite with Drizzle ORM
- **Authentication**: Google OAuth 2.0
- **Token Management**: JWT (JSON Web Tokens)
- **Language**: TypeScript
- **Runtime**: Node.js

## Prerequisites

- Node.js (v18 or higher)
- npm or pnpm
- Google OAuth 2.0 credentials

## Setup

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd hono-google-auth
pnpm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
# Google OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google

# JWT Configuration
JWT_SECRET=your_jwt_secret_key

# Database Configuration
DB_FILE_NAME=./database.db

# Server Configuration
PORT=3000
```

### 3. Database Setup

```bash
pnpm run db-push
```

### 4. Start Development Server

```bash
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

### Authentication Routes

#### `GET /auth/google`

Initiates Google OAuth authentication flow.

#### `GET /auth/google` (callback)

Handles Google OAuth callback and returns JWT tokens.

**Response:**

```json
{
	"accessToken": "jwt_access_token",
	"refreshToken": "jwt_refresh_token"
}
```

#### `POST /auth/refresh`

Refreshes access token using refresh token.

**Request:**

```json
{
	"refreshToken": "jwt_refresh_token"
}
```

**Response:**

```json
{
	"success": true,
	"accessToken": "new_jwt_access_token"
}
```

### User Routes

#### `GET /user/profile`

Get authenticated user profile (requires Bearer token).

**Headers:**

```
Authorization: Bearer <access_token>
```

**Response:**

```json
{
	"success": true,
	"user": {
		"id": 1,
		"googleId": "google_user_id",
		"name": "User Name",
		"email": "user@example.com",
		"avatar": "profile_picture_url"
	}
}
```

### Root Endpoint

#### `GET /`

Health check endpoint.

**Response:**

```json
{
	"success": true,
	"message": "Hello Hono!"
}
```

## Database Schema

### Users Table

- `id` (INTEGER, PRIMARY KEY)
- `googleId` (TEXT, UNIQUE)
- `name` (TEXT)
- `email` (TEXT, UNIQUE)
- `avatar` (TEXT)

### Refresh Tokens Table

- `id` (INTEGER, PRIMARY KEY)
- `userId` (INTEGER)
- `token` (TEXT)
- `expiresAt` (INTEGER)

## Authentication Flow

1. User initiates authentication by visiting `/auth/google`
2. User is redirected to Google OAuth consent screen
3. After approval, Google redirects back with authorization code
4. Server exchanges code for user information
5. Server creates/updates user in database
6. Server generates JWT access and refresh tokens
7. Tokens are returned to client
8. Client uses access token for authenticated requests
9. Client can refresh tokens using `/auth/refresh` endpoint

## Token Management

- **Access Token**: Valid for 15 minutes
- **Refresh Token**: Valid for 30 days
- Access tokens are required for protected routes
- Refresh tokens can generate new access tokens

## Scripts

- `pnpm run dev` - Start development server with hot reload
- `pnpm run build` - Build TypeScript to JavaScript
- `pnpm run start` - Start production server
- `pnpm run db-push` - Push database schema changes

## Security Considerations

- JWT secrets should be stored securely in environment variables
- Google OAuth credentials should never be committed to version control
- Refresh tokens are stored in database for revocation capability
- All sensitive routes require valid access tokens

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
