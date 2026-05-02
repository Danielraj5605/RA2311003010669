# Notification System Design

## Architecture

```
Frontend (Next.js) <--> Backend (Express) <--> Evaluation Service
       |                    |
       v                    v
   Logging             JSON Storage
```

## Components

1. **Logging Middleware** - Shared Log function
2. **Backend** - Express API on port 3001
3. **Frontend** - Next.js on port 3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| GET | /api/notifications | Get all notifications |
| POST | /api/notifications | Create notification |
| PUT | /api/notifications/:id | Update notification |
| DELETE | /api/notifications/:id | Delete notification |
| GET | /health | Health check |

## Database Schema

**Users:** id, email, name, mobileNo, githubUsername, rollNo, accessToken, createdAt

**Notifications:** id, userId, title, message, type (email/sms/push), status (pending/sent/failed), scheduledAt, createdAt

## External APIs

**Registration:** `POST http://20.207.122.201/evaluation-service/register`

**Logging:** `POST http://20.207.122.201/evaluation-service/logs`

## Tech Stack

- Backend: Node.js + Express (JavaScript)
- Frontend: Next.js + React (JavaScript)
- Storage: JSON file
- Styling: Vanilla CSS