# SwiftParcel – Parcel Management System

**Full Stack Web Application | React | Node.js | Express | MongoDB**

## Project Overview

SwiftParcel is a full-stack parcel management system designed to simplify parcel booking, tracking, hub management, and delivery operations.

The application provides separate functionality for customers and delivery agents. Customers can register, log in, book parcels, view their parcel history, and cancel booked parcels. Agents can manage hubs and update parcel delivery statuses.

The project demonstrates React component architecture, REST API development, JWT authentication, MongoDB database management, caching, event-driven processing, and backend scalability.

---

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- React Router DOM
- Context API
- CSS
- Axios / Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- NodeCache
- Node.js EventEmitter

### Development and Testing Tools
- Visual Studio Code
- MongoDB Compass
- Postman / Thunder Client
- Git and GitHub
- npm

---

# Task 1: React Component Architecture, Routing and State

**Unit 1 | Practicals 1, 2 | CO1 | 4 Marks**

### Objective
To develop a React frontend for SwiftParcel using reusable components, routing, and state management.

### Implementation

The frontend was developed using React and Vite.

The following components and pages were implemented:

| Component / Page | Description |
|---|---|
| LoginPage | Customer login |
| BookParcelPage | Parcel booking form |
| MyParcelsPage | Displays customer parcels |
| AgentPanel | Agent dashboard |
| ParcelCard | Reusable parcel information card |
| NavBar | Application navigation |
| ProtectedRoute | Protects authenticated routes |
| AuthContext | Manages authentication state |

### ParcelCard Features

The ParcelCard component displays:

- Tracking ID
- Destination city
- Weight
- Service type
- Parcel status
- Delivery charge

Additional functionality:
- Coloured status badges.
- EXPRESS label for express parcels.
- Cancel button only for booked parcels.
- Callback function for parcel cancellation.

### Routing

| Route | Component | Access |
|---|---|---|
| / | LoginPage | Public |
| /book | BookParcelPage | Protected |
| /my-parcels | MyParcelsPage | Protected |
| /agent | AgentPanel | Agent only |

### State Management

AuthContext manages:
- Customer information
- JWT token
- User role
- Login functionality
- Logout functionality

The parcel booking form uses controlled inputs with useState.

Estimated delivery charges are calculated dynamically during rendering.

**Result:** Successfully developed the React frontend with reusable components, protected routes, and state management.

---

# Task 2: API Consumption, Lazy Loading and Measured Performance

**Units 1, 2 | Practicals 3, 6, 8 | CO1 | 4 Marks**

### Objective
To integrate the React frontend with the Express backend and improve application performance using lazy loading.

### Implementation

The frontend communicates with the backend using REST API requests.

The API base URL is configured through the Vite environment variable:

`VITE_API_URL`

### MyParcelsPage

Implemented functionality:
- Fetch customer parcels using GET API.
- Send JWT token through Authorization headers.
- Display loading indicators.
- Display error messages when requests fail.
- Automatically log out when the server returns 401.
- Display parcels using ParcelCard.
- Filter parcels by delivery status.
- Cancel booked parcels using PATCH API.
- Update parcel state without fetching all parcels again.

### BookParcelPage

Implemented functionality:
- Controlled form inputs.
- Origin hub selection.
- Destination city.
- Parcel weight.
- Service type selection.
- Live estimated charge.
- Parcel booking through POST API.
- Display server-generated tracking ID.

### Lazy Loading

AgentPanel is loaded using:

- React.lazy()
- Suspense

A meaningful fallback message is displayed while the component loads.

Only users with the agent role can access the agent dashboard.

### Performance Evidence

**Bundle size comparison**

| Build | Main JavaScript Bundle Size |
|---|---|
| Before lazy loading | [Enter actual size] |
| After lazy loading | [Enter actual size] |

**Evidence to attach:**
1. npm run build output before lazy loading.
2. npm run build output after lazy loading.
3. Separate AgentPanel JavaScript chunk.
4. Browser DevTools Network screenshot using Slow 3G showing the chunk loading when `/agent` is opened.

**Result:** Successfully integrated the React frontend with backend APIs and implemented lazy loading to improve initial loading performance.

---

# Task 3: Express REST API, Middleware Pipeline and JWT Authentication

**Unit 3 | Practicals 4, 7 | CO2, CO6 | 4 Marks**

### Objective
To develop a secure REST API using Express.js with middleware, JWT authentication, and role-based authorization.

### API Endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /api/v1/auth/register | Public | Register customer |
| POST | /api/v1/auth/login | Public | Customer login |
| GET | /api/v1/hubs | Public | Get all hubs |
| PATCH | /api/v1/hubs/:id | Agent | Update hub |
| POST | /api/v1/parcels | Customer | Book parcel |
| GET | /api/v1/parcels/my | Customer | Get customer parcels |
| PATCH | /api/v1/parcels/:id/cancel | Owner | Cancel parcel |
| PATCH | /api/v1/parcels/:id/status | Agent | Update parcel status |

### Middleware Implementation

The following middleware functions were implemented:

**1. requestLogger**
- Logs HTTP method, route, status code, and response time.
- Uses the response finish event.

**2. authGuard**
- Verifies JWT tokens.
- Extracts customer ID and role.
- Returns 401 for missing or invalid tokens.

**3. authorize**
- Implements role-based access control.
- Restricts unauthorized users.

**4. validateParcel**
- Validates parcel request data.
- Checks destination city, weight, and service type.
- Returns 400 for invalid input.

**5. Error Handling**
- Handles unknown routes through a 404 handler.
- Uses a global error handler.
- Returns structured JSON error responses.
- Prevents stack traces from being exposed to clients.

### JWT Authentication

- Passwords are hashed using bcryptjs.
- JWT contains user ID and role.
- Token expiry is one hour.
- Customer registration always assigns the customer role.
- Password hashes are never returned in API responses.

### Richardson Maturity Model

**Level 2 – HTTP Verbs and Resources**

The SwiftParcel API follows Level 2 of the Richardson Maturity Model because it uses resource-based URLs, HTTP methods such as GET, POST, and PATCH, and appropriate HTTP status codes. It does not implement Level 3 hypermedia controls.

**Result:** Successfully developed REST APIs with JWT authentication, middleware, role-based access control, and structured error handling.

---

# Task 4: MongoDB + Mongoose Schema Design, Validation and Business Rules

**Unit 3 | Practical 5 | CO2, CO3 | 4 Marks**

### Objective
To connect the backend with MongoDB using Mongoose and implement database schemas, validation, and parcel business rules.

### Database Connection

MongoDB is connected using Mongoose and the `MONGO_URI` environment variable.

MongoDB Compass is used to inspect and manage database collections.

### Database Schemas

**1. Customer Schema**

| Field | Description |
|---|---|
| name | Required customer name |
| email | Required, unique, lowercase |
| password | Required, hidden using select: false |
| phone | Customer phone number |
| role | customer, agent, or admin |

**2. Hub Schema**

| Field | Description |
|---|---|
| name | Required hub name |
| city | Required city |
| pincode | Required six-digit pincode |
| isOperational | Boolean, default true |

**3. Parcel Schema**

| Field | Description |
|---|---|
| trackingId | Unique tracking identifier |
| customerId | Reference to Customer |
| originHubId | Reference to Hub |
| destinationCity | Destination city |
| weightKg | Minimum 0.1 kg, maximum 30 kg |
| serviceType | standard or express |
| charge | Server-calculated delivery charge |
| status | Parcel delivery status |

All schemas use timestamps.

A compound index is created on:

`{ customerId: 1, createdAt: -1 }`

### Parcel Business Rules

**1. Hub Validation**

- Parcel booking requires an existing operational hub.
- Non-operational hubs cannot be used.

**2. Delivery Charge Calculation**

Standard charge:

`Charge = 50 + (20 × Weight)`

Express charge:

`Charge = Standard Charge × 1.5`

The backend calculates the charge, ignoring client-provided charges.

**3. Tracking ID**

A unique tracking ID is generated using the prefix `SP`, timestamp, and random digits.

**4. Parcel Cancellation**

Only parcels with booked status can be cancelled.

**5. Parcel Status Progression**

The allowed status sequence is:

`booked → in-transit → out-for-delivery → delivered`

Backward or skipped status changes are rejected.

**6. Customer Parcel Retrieval**

- Retrieves parcels belonging to the logged-in customer.
- Sorts parcels by newest first.
- Populates origin hub name and city.

### Database Error Handling

| Error | HTTP Status |
|---|---|
| ValidationError | 400 |
| Duplicate key | 409 |
| Invalid ObjectId | 400 |

### Database Seeding

At least three hubs are seeded into MongoDB, including one non-operational hub.

**Result:** Successfully connected MongoDB with the Express backend and implemented Mongoose schemas, validation, and parcel business rules.

---

# Task 5: Caching, Event-Driven Asynchronous Processing and Scaling Analysis

**Units 3, 4 | Practicals 9, 10 | CO4**

### Objective
To improve backend performance using in-memory caching, implement asynchronous event-driven processing, and analyze backend scalability.

## A. In-Memory Caching

NodeCache is used to cache the response of:

`GET /api/v1/hubs`

Configuration:

- Cache key: `hubs:all`
- TTL: 60 seconds
- Cache header: `X-Cache`

Cache behaviour:

| Request | Expected Result |
|---|---|
| First GET | MISS |
| Second GET | HIT |
| Third GET | HIT |
| After successful PATCH | Cache invalidated |
| Next GET | MISS |

When a hub is successfully updated, the cached data is deleted using:

`cache.del('hubs:all')`

The next GET request retrieves fresh data from MongoDB.

## B. Response-Time Evidence

The response time of three MISS and three HIT requests is measured using Postman.

### Response-Time Table

| Request | Cache Status | Response Time |
|---|---|---|
| 1 | MISS | [Actual time] ms |
| 2 | MISS | [Actual time] ms |
| 3 | MISS | [Actual time] ms |
| 4 | HIT | [Actual time] ms |
| 5 | HIT | [Actual time] ms |
| 6 | HIT | [Actual time] ms |

**Average MISS response time:**

[Enter calculated average] ms

**Average HIT response time:**

[Enter calculated average] ms

**Interpretation:**

Cached requests generally respond faster because data is retrieved from memory rather than repeatedly querying MongoDB.

## C. Event-Driven Asynchronous Processing

A custom EventEmitter class is created in:

`backend/events/parcelEvents.js`

A shared event instance is exported.

### Parcel Booking Event

After a parcel is successfully saved, the backend emits:

`parcel-booked`

Event data includes:
- trackingId
- destinationCity
- Customer email

### Notification Listener

The listener is implemented in:

`backend/listeners/notificationListener.js`

The notification listener simulates SMS processing using a two-second delay.

Console messages:

`[NOTIFY] start`

`[NOTIFY] done`

The listener is registered once when the server starts.

The API sends the HTTP 201 Created response without waiting for the notification to complete.

### Console Evidence

Attach a screenshot showing:

1. Notification start timestamp.
2. POST parcel request logger with HTTP 201 and response time.
3. Notification completion timestamp.

The request logger must appear before `[NOTIFY] done`.

## D. Scaling Analysis

When three backend instances run behind a load balancer, each NodeCache instance maintains separate cached data, which can cause inconsistent results. Redis can replace NodeCache by providing shared distributed caching.

Similarly, an in-process EventEmitter works only inside its own backend instance. RabbitMQ can replace it by distributing events between instances. This supports stateless service design because backend instances do not depend on their own local memory for shared state or background processing.

**Result:** Implemented in-memory caching, cache invalidation, asynchronous event-driven notifications, and documented the scaling requirements.

---

# Project Structure

```text
SwiftParcel/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NavBar.jsx
│   │   │   ├── ParcelCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── BookParcelPage.jsx
│   │   │   ├── MyParcelsPage.jsx
│   │   │   └── AgentPanel.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   └── App.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── parcelController.js
│   │
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Hub.js
│   │   └── Parcel.js
│   │
│   ├── middleware/
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   ├── requestLogger.js
│   │   └── validateParcel.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hubRoutes.js
│   │   └── parcelRoutes.js
│   │
│   ├── events/
│   │   └── parcelEvents.js
│   │
│   ├── listeners/
│   │   └── notificationListener.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# Installation and Execution

### Prerequisites

- Node.js
- npm
- MongoDB Atlas or MongoDB
- MongoDB Compass
- Visual Studio Code

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Backend Environment

Create a `.env` file:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

### 4. Start Backend

```bash
npm run dev
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Configure Frontend Environment

Create `.env`:

```env
VITE_API_URL=http://localhost:5000
```

### 7. Start Frontend

```bash
npm run dev
```

Frontend: