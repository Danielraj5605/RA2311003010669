# Campus Notifications System

## Overview

Campus notification system with Priority Inbox and filtering capabilities.

## Components

1. **Logging Middleware** - Shared Log function
2. **Backend** - Express API on port 3001
3. **Frontend** - Next.js on port 3000

## Priority Algorithm

Weight assignment:
| Type | Weight |
|------|--------|
| Placement | 3 |
| Result | 2 |
| Event | 1 |

Sorting: Weight (desc) → Timestamp (desc)

**How top N is maintained efficiently:**
1. Sort by weight descending (Placement first)
2. For same weight, sort by timestamp descending (latest first)
3. Slice first N

Time complexity: O(n log n). For small campus datasets (hundreds), this is efficient.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/notifications | Get all (supports ?limit&page¬ification_type) |
| GET | /api/notifications/priority | Get top N priority (supports ?limit) |
| GET | /health | Health check |

## Frontend Features

- **All Tab**: View all notifications with pagination
- **Priority Tab**: View top N important notifications
- **Filter**: By notification type (Event/Result/Placement)
- **Seen/Unseen**: Visual indicator, click to mark as seen
- **Responsive**: Works on mobile and desktop

## Tech Stack

- Backend: Node.js + Express
- Frontend: Next.js + React
- Styling: Plain CSS (responsive)