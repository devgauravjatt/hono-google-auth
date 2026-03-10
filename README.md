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

#### `POST /auth/logout`

Logs out user by invalidating refresh token.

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
	"message": "Logged out successfully"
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

## System Architecture

```mermaid
graph TB
    A[Client Application] --> B[Hono Server]
    B --> C[Google OAuth]
    B --> D[SQLite Database]
    B --> E[JWT Token Manager]

    subgraph "Authentication Flow"
        C --> F[User Profile]
        F --> D
        D --> E
        E --> B
        B --> A
    end

    subgraph "Database Schema"
        D --> G[Users Table]
        D --> H[Refresh Tokens Table]
    end
```

## Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client
    participant S as Hono Server
    participant G as Google OAuth
    participant DB as Database

    U->>C: Click Login
    C->>S: GET /auth/google
    S->>G: Redirect to Google
    G->>U: Show consent screen
    U->>G: Grant permission
    G->>S: Redirect with code
    S->>G: Exchange code for user info
    G->>S: Return user profile
    S->>DB: Create/update user
    S->>DB: Store refresh token
    S->>S: Generate JWT tokens
    S->>C: Return access & refresh tokens
    C->>C: Store tokens

    Note over C,DB: User can now access protected routes

    U->>C: Click Logout
    C->>S: POST /auth/logout with refresh token
    S->>DB: Delete refresh token
    S->>C: Logout success response
    C->>C: Clear stored tokens
```

## Token Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Authentication
    Authentication --> AccessToken: Login
    Authentication --> RefreshToken: Generate both

    AccessToken --> ProtectedRoute: Bearer token
    ProtectedRoute --> AccessToken: Valid request
    AccessToken --> Expired: 15 min timeout
    Expired --> RefreshToken: Use refresh token

    RefreshToken --> NewAccessToken: POST /auth/refresh
    NewAccessToken --> ProtectedRoute: Continue access
    RefreshToken --> Logout: POST /auth/logout
    RefreshToken --> Expired: 30 days timeout

    Logout --> [*]: Tokens invalidated
    Expired --> [*]: Re-authenticate
    ProtectedRoute --> [*]: Logout
```

## Token Management

- **Access Token**: Valid for 15 minutes
- **Refresh Token**: Valid for 30 days
- Access tokens are required for protected routes
- Refresh tokens can generate new access tokens
