# EventHive API

## About the Project

EventHive is an event management backend project. Users can create accounts, log in, view events, and book tickets. Organizers can create and manage their own events.

This project was built using Node.js, Express.js, TypeScript, and PostgreSQL.

## Main Features

- User registration and login
- Password hashing using bcrypt
- JWT authentication
- Two user roles: attendee and organizer
- Organizers can create, update, and delete their own events
- Anyone can view and search events
- Users can book tickets
- Users can see and cancel their own bookings
- Available seats are updated after booking or cancellation

## Technologies

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- pg
- bcrypt
- jsonwebtoken

## Project Structure

```text
src/
├── config/
├── middleware/
├── modules/
│   ├── auth/
│   ├── event/
│   └── booking/
├── utils/
├── app.ts
└── server.ts
```

## How to Run the Project

### 1. Clone the Repository

```bash
git clone <GITHUB_REPOSITORY_URL>
cd eventhive-api
```

### 2. Install Packages

```bash
npm install
```

### 3. Create Environment File

Create a `.env` file in the root folder and add these variables:

```env
PORT=4000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
```

### 4. Set Up Database

Create a PostgreSQL database and run the SQL commands from `schema.sql`.

### 5. Start the Server

```bash
npm run dev
```

The server will start on port 4000.

## API Endpoints

Base URL: `/api/v1`

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/signup` | Public |
| POST | `/auth/login` | Public |

**Signup body:**

```json
{
  "name": "Sarah Connor",
  "email": "sarah@example.com",
  "password": "12345678",
  "role": "organizer"
}
```

The `role` field is optional. If it is not provided, the default role is `attendee`.

**Login body:**

```json
{
  "email": "sarah@example.com",
  "password": "12345678"
}
```

### Events

| Method | Endpoint | Access |
|---|---|---|
| POST | `/events` | Organizer |
| GET | `/events` | Public |
| GET | `/events/:id` | Public |
| PATCH | `/events/:id` | Event Owner |
| DELETE | `/events/:id` | Event Owner |

**Create event body:**

```json
{
  "title": "Tech Conference",
  "description": "A technology conference",
  "category": "Technology",
  "date": "2026-12-20T10:00:00",
  "location": "Tokyo",
  "total_seats": 50,
  "price": 500
}
```

**Search events:**

```text
GET /api/v1/events?search=technology
```

**Update event body:**

```json
{
  "title": "Updated Tech Conference"
}
```

Only the fields that need to be changed should be sent.

### Bookings

| Method | Endpoint | Access |
|---|---|---|
| POST | `/bookings` | Authenticated Users |
| GET | `/bookings` | Authenticated Users |
| PATCH | `/bookings/:id/cancel` | Booking Owner |

**Create booking body:**

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

## Authentication Header

For protected routes, send the JWT token in the Authorization header:

```text
Authorization: Bearer <your_token>
```

## Error Response

Validation errors are returned in this format:

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "tickets_booked",
      "message": "Must be at least 1"
    }
  ]
}
```

## Live Deployment

Live URL: To be added.

## Interview Video

Video link: To be added.

## GitHub Repository

Repository URL: <GITHUB_REPOSITORY_URL>
