# EventHive API

A RESTful backend API for event management and ticket booking, built with Node.js, Express.js, TypeScript, and PostgreSQL.

EventHive allows users to discover events, book tickets, and manage their bookings. Organizers can create and manage their own events through a role-based authentication system.

---

## About the Project

EventHive is an event management backend application developed as part of Assignment 2.

The application provides two types of users:

- **Attendee:** Can browse events, search for events, book tickets, view their bookings, and cancel bookings.
- **Organizer:** Can perform attendee activities except booking their own events. Organizers can also create, update, and delete their own events.

The project follows a modular and layered architecture to keep the application organized and maintainable.

---

## Features

 Authentication & Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based authorization.
- Two user roles: attendee and organizer.
- Protected routes using authentication middleware.

 Event Management
- Organizers can create events.
- Organizers can update their own events.
- Organizers can delete their own events.
- Anyone can browse available events.
- Anyone can search events by title or description.
- View individual event details with organizer information.
- Event owners are verified before updating or deleting events.

 Ticket Booking
- Authenticated users can book event tickets.
- Users can view their own bookings.
- Users can cancel their own bookings.
- Available seats are automatically updated after booking or cancellation.
- Total booking price is calculated automatically.
- Users cannot book events that have already passed.
- Organizers cannot book their own events.
- Booking transactions and row locking help prevent seat overselling.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| TypeScript | Type-safe development |
| PostgreSQL | Relational database |
| pg | PostgreSQL connection |
| bcrypt | Password hashing |
| jsonwebtoken | JWT authentication |
| dotenv | Environment configuration |

---

 Project Architecture

The project follows a feature-based modular and layered architecture.

Each module separates responsibilities into different layers:

 **Route:** Defines API endpoints and middleware.
 **Controller:** Handles HTTP requests and responses.
 **Service:** Contains application business logic.
 **Repository:** Handles database queries.

### Project Structure

```text
eventhive-api/
│
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── env.ts
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── error.middleware.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── 
             auth.controller.ts
│   │   │   ├── auth.repository.ts
│   │   │   ├── auth.routs.ts
│   │   │   └── auth.service.ts
│   │   │
│   │   ├── event/
│   │   │   ├── event.controller.ts
│   │   │   ├── event.repository.ts
│   │   │   ├── event.routs.ts
│   │   │   └── event.service.ts
│   │   │
│   │   └── booking/
│   │       ├── booking.controller.ts
│   │       ├── booking.repository.ts
│   │       ├── booking.routs.ts
│   │       └── booking.service.ts
│   │
│   ├── utils/
│   │   └── appError.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── schema.sql
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

 Database Design

The application uses PostgreSQL with three main tables.

### 1. Users

Stores user account information.

| Column | Description |
|---|---|
| id | Unique user ID |
| name | User name |
| email | Unique email address |
| password | Hashed password |
| role | attendee or organizer |
| created_at | Account creation time |
| updated_at | Last update time |

 2. Events

Stores event information.

| Column | Description |
|---|---|
| id | Unique event ID |
| title | Event title |
| description | Event description |
| category | Event category |
| date | Event date and time |
| location | Event location |
| total_seats | Total available capacity |
| available_seats | Remaining seats |
| price | Ticket price |
| organizer_id | Event owner's user ID |
| created_at | Creation time |
| updated_at | Last update time |

 3. Bookings

Stores ticket booking information.

| Column | Description |
|---|---|
| id | Unique booking ID |
| event_id | Related event ID |
| attendee_id | User who booked tickets |
| tickets_booked | Number of tickets |
| total_price | Total booking price |
| status | confirmed or cancelled |
| created_at | Booking creation time |
| updated_at | Last update time |

---

## Installation & Setup

Requirements: Node.js 22.x or 24.x and PostgreSQL.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the local environment file:

   ```bash
   cp .env.example .env
   ```

3. Set `DATABASE_URL`, `JWT_SECRET`, and `JWT_EXPIRES_IN` in `.env`. Keep this
   file private and never commit it.
4. Create an empty PostgreSQL database. The application creates the required
   tables on startup using `src/config/db.ts`.
5. Start the development server:

   ```bash
   npm run dev
   ```

   For a production bundle, run `npm run build` and then `npm start`.


## API Documentation



All request and response body fields follow the assignment's specified naming conventions.

### Authentication APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/signup` | Public | Register a new user |
| POST | `/auth/login` | Public | Login and receive JWT |

#### 1. User Signup

**Endpoint:** `POST /api/v1/auth/signup`

**Access:** Public

Request body:

```json
{
  "name": "Sarah Connor",
  "email": "sarah@example.com",
  "password": "12345678",
  "role": "organizer"
}
```



**Success Status:** `201 Created`

#### 2. User Login

**Endpoint:** `POST /api/v1/auth/login`

**Access:** Public

Request body:

```json
{
  "email": "sarah@example.com",
  "password": "12345678"
}
```

**Success Status:** `200 OK`

Returns a JWT token and user information.

---

### Event APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/events` | Organizer | Create an event |
| GET | `/events` | Public | Get all events |
| GET | `/events/:id` | Public | Get event details |
| PATCH | `/events/:id` | Event Owner | Update an event |
| DELETE | `/events/:id` | Event Owner | Delete an event |

#### 3. Create Event

**Endpoint:** `POST /api/v1/events`

**Access:** Organizer only

Request body:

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

The organizer ID is obtained from the authenticated user's JWT token.

**Success Status:** `201 Created`

#### 4. Get All Events

**Endpoint:** `GET /api/v1/events`

**Access:** Public

Returns all events ordered by creation date, newest first.

**Search Events:**

```text
GET /api/v1/events?search=technology
```

Search supports case-insensitive partial matching against event titles and descriptions.

**Success Status:** `200 OK`
 5. Get Event Details

**Endpoint:** `GET /api/v1/events/:id`

**Access:** Public

Example:

```text
GET /api/v1/events/1
```

Returns event details along with organizer information.

**Success Status:** `200 OK`

#### 6. Update Event

**Endpoint:** `PATCH /api/v1/events/:id`

**Access:** Event Owner only

Example request:

```json
{
  "title": "Updated Tech Conference"
}
```

Only the fields that need to be changed should be included in the request body.

**Success Status:** `200 OK`

#### 7. Delete Event

**Endpoint:** `DELETE /api/v1/events/:id`

**Access:** Event Owner only

Organizers can delete their own events if there are no confirmed bookings.

**Success Status:** `200 OK`

---

 Booking APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/bookings` | Authenticated Users | Book event tickets |
| GET | `/bookings` | Authenticated Users | Get own bookings |
| PATCH | `/bookings/:id/cancel` | Booking Owner | Cancel a booking |

#### 8. Create Booking

**Endpoint:** `POST /api/v1/bookings`

**Access:** Authenticated users (attendee and organizer)

Request body:

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

The system automatically calculates the total price and updates available seats.

**Success Status:** `201 Created`

#### 9. Get My Bookings

**Endpoint:** `GET /api/v1/bookings`

**Access:** Authenticated users

Returns only the bookings belonging to the currently authenticated user, ordered by newest first.

**Success Status:** `200 OK`

#### 10. Cancel Booking

**Endpoint:** `PATCH /api/v1/bookings/:id/cancel`

**Access:** Booking Owner only

Example:

```text
PATCH /api/v1/bookings/1/cancel
```

When a booking is cancelled, the booking status changes to `cancelled` and the booked seats are restored to the event.

Success Status:** `200 OK`

### Success Response Data

All successful responses use `{ "success": true, "message": "...", "data": ... }`.

| Endpoint | `data` shape |
|---|---|
| `POST /api/v1/auth/signup` | `{ id, name, email, role, created_at, updated_at }` |
| `POST /api/v1/auth/login` | `{ token, user: { id, name, email, role } }` |
| `POST /api/v1/events` | Event fields: `id, title, description, category, date, location, total_seats, available_seats, price, organizer_id, created_at, updated_at` |
| `GET /api/v1/events` | Array of event fields listed above |
| `GET /api/v1/events/:id` | Event fields above plus `organizer: { id, name, email }` |
| `PATCH /api/v1/events/:id` | Updated event fields listed above |
| `DELETE /api/v1/events/:id` | `null` |
| `POST /api/v1/bookings` | `{ id, event_id, attendee_id, tickets_booked, total_price, status, created_at, updated_at }` |
| `GET /api/v1/bookings` | Array of `{ id, event: { id, title, date, location }, tickets_booked, total_price, status, created_at }` |
| `PATCH /api/v1/bookings/:id/cancel` | `{ id, event_id, attendee_id, tickets_booked, total_price, status, created_at, updated_at }` |

---

 Authentication

EventHive uses JSON Web Tokens (JWT) to protect private API routes.

After a successful login, the API returns an authentication token.

For protected routes, include the token in the request header:

```http
Authorization: Bearer <JWT_TOKEN>
```

The API also supports sending the token without the `Bearer` prefix.

 Role-Based Access Control

| Role | Permissions |
|---|---|
| Attendee | Browse events, search events, book tickets, view and cancel own bookings |
| Organizer | Attendee permissions except booking own events; create, update and delete own events |

---

Error Handling

The application uses a centralized error-handling middleware and a custom `AppError` class.

Validation errors follow this response structure:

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

{
  "success": false,
  "message": "Event not found"
}
```

 HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created successfully |
| 400 | Validation or business rule error |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 500 | Internal Server Error |

---

 Security & Data Integrity

- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Role-based middleware protects restricted routes.
- Parameterized SQL queries help prevent SQL injection.
- PostgreSQL constraints maintain data integrity.
- Database transactions are used for booking and cancellation operations.
- Row-level locking helps prevent overselling event seats.
- Users can only manage their own bookings and organizers can only manage their own events.




## GitHub Repository

**Repository:** https://github.com/mdnaimhosain/eventhive-api

## Video: 1,  https://drive.google.com/file/d/1uFsjxDXx6g4OIBtZ-orR7-ptr6UT5MWH/view?usp=sharing

## Video: 2,  https://drive.google.com/file/d/1_un_Bhj2phTIaPtqOHZidrjrvO0lnbL_/view?usp=sharing


## Vercel Deployment

Production URL: https://eventhive-api-weld.vercel.app/

Set `DATABASE_URL`, `JWT_SECRET`, and `JWT_EXPIRES_IN` in the Vercel project's
Production Environment Variables before deploying. Do not commit `.env`; use
`.env.example` as a template for local development.

The Vercel function entry point is `src/app.ts`.

<!-- Assignment Done -->

