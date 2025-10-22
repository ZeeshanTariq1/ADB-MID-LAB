
# Flight Tracker System - Complete API Documentation

## Base URL
```
http://localhost:5000/api
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Success message",
  "data": {...}
}
```

### Error Response
```json
{
  "success": false,
  "error": "Detailed error message"
}
```

---

## Flight Management Endpoints

### 1. Create Flight
Create a new flight schedule.

**Endpoint:** `POST /api/flights`

**Request Body:**
```json
{
  "flightNumber": "PK301",
  "airline": "Pakistan International Airlines",
  "origin": "KHI",
  "destination": "LHE",
  "aircraftType": "A320",
  "scheduledDeparture": "2024-01-15T08:00:00.000Z",
  "scheduledArrival": "2024-01-15T09:30:00.000Z"
}
```

**Response: 201 Created**
```json
{
  "success": true,
  "data": {
    "_id": "68efeec96721bc52660d4ebf",
    "flightNumber": "PK301",
    "airline": "Pakistan International Airlines",
    "origin": "KHI",
    "destination": "LHE",
    "status": "scheduled",
    "aircraftType": "A320",
    "scheduledDeparture": "2024-01-15T08:00:00.000Z",
    "scheduledArrival": "2024-01-15T09:30:00.000Z"
  }
}
```

---

### 2. Get All Flights
Retrieve all flights from the database.

**Endpoint:** `GET /api/flights`

**Response: 200 OK**
```json
{
  "success": true,
  "data": [
    {
      "_id": "68efeec96721bc52660d4ebf",
      "flightNumber": "PK301",
      "airline": "Pakistan International Airlines",
      "origin": "KHI",
      "destination": "LHE",
      "status": "active",
      "aircraftType": "A320",
      "scheduledDeparture": "2024-01-15T08:00:00.000Z",
      "scheduledArrival": "2024-01-15T09:30:00.000Z",
      "actualDeparture": "2024-01-15T08:05:00.000Z",
      "createdAt": "2024-01-15T07:00:00.000Z",
      "updatedAt": "2024-01-15T08:05:00.000Z"
    }
  ]
}
```

---

### 3. Get Specific Flight
Retrieve details of a specific flight by ID.

**Endpoint:** `GET /api/flights/:id`

**Example:** `GET /api/flights/68efeec96721bc52660d4ebf`

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "_id": "68efeec96721bc52660d4ebf",
    "flightNumber": "PK301",
    "airline": "Pakistan International Airlines",
    "origin": "KHI",
    "destination": "LHE",
    "status": "active",
    "aircraftType": "A320"
  }
}
```

---

### 4. Complete Flight
Mark flight as completed and archive tracking data.

**Endpoint:** `POST /api/flights/:id/complete`

**Example:** `POST /api/flights/68efeec96721bc52660d4ebf/complete`

**Response: 200 OK**
```json
{
  "success": true,
  "message": "Flight completed and archived",
  "data": {
    "flightLog": {
      "_id": "65a1b2c3d4e5f67890123458",
      "flightId": "68efeec96721bc52660d4ebf",
      "flightNumber": "PK301",
      "trackingData": [
        {
          "timestamp": "2024-01-15T08:05:00.000Z",
          "latitude": 24.9065,
          "longitude": 67.1605,
          "altitude": 0,
          "speed": 0,
          "heading": 0
        }
      ]
    }
  }
}
```

---

### 5. Delete Flight
Delete a flight from the database.

**Endpoint:** `DELETE /api/flights/:id`

**Example:** `DELETE /api/flights/68efeec96721bc52660d4ebf`

**Response: 200 OK**
```json
{
  "success": true,
  "message": "Flight deleted successfully",
  "data": {
    "_id": "68efeec96721bc52660d4ebf",
    "flightNumber": "PK301",
    "airline": "Pakistan International Airlines"
  }
}
```

---

### 6. Delete Flight Log
Delete flight log by flight ID.

**Endpoint:** `DELETE /api/flights/:id/log`

**Example:** `DELETE /api/flights/68efeec96721bc52660d4ebf/log`

**Response: 200 OK**
```json
{
  "success": true,
  "message": "Flight log deleted successfully",
  "data": {
    "_id": "65a1b2c3d4e5f67890123458",
    "flightId": "68efeec96721bc52660d4ebf",
    "flightNumber": "PK301"
  }
}
```

---

## Flight Tracking Endpoints

### 1. Ingest Position Data
Send flight position data from radio receivers.

**Endpoint:** `POST /api/tracking/position`

**Request Body:**
```json
{
  "flightNumber": "PK301",
  "latitude": 24.9065,
  "longitude": 67.1605,
  "altitude": 35000,
  "speed": 450,
  "heading": 180,
  "source": "receiver_khi_1"
}
```

**Response: 201 Created**
```json
{
  "success": true,
  "data": {
    "_id": "65a1b2c3d4e5f67890123457",
    "flightId": "68efeec96721bc52660d4ebf",
    "flightNumber": "PK301",
    "timestamp": "2024-01-15T08:05:00.000Z",
    "latitude": 24.9065,
    "longitude": 67.1605,
    "altitude": 35000,
    "speed": 450,
    "heading": 180,
    "source": "receiver_khi_1"
  }
}
```

---

### 2. Get Flight Tracking History
**Endpoint:** `GET /api/tracking/:flightNumber`

**Example:** `GET /api/tracking/PK301`

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "flight": {
      "_id": "68efeec96721bc52660d4ebf",
      "flightNumber": "PK301",
      "airline": "Pakistan International Airlines",
      "origin": "KHI",
      "destination": "LHE",
      "status": "active",
      "aircraftType": "A320"
    },
    "positions": [
      {
        "timestamp": "2024-01-15T08:05:00.000Z",
        "latitude": 24.9065,
        "longitude": 67.1605,
        "altitude": 0,
        "speed": 0,
        "heading": 0
      },
      {
        "timestamp": "2024-01-15T08:30:00.000Z",
        "latitude": 25.3969,
        "longitude": 68.3669,
        "altitude": 35000,
        "speed": 450,
        "heading": 45
      }
    ]
  }
}
```

---

### 3. Get Current Flight Position
**Endpoint:** `GET /api/tracking/:flightNumber/current`

**Example:** `GET /api/tracking/PK301/current`

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "_id": "65a1b2c3d4e5f67890123457",
    "flightNumber": "PK301",
    "timestamp": "2024-01-15T09:25:00.000Z",
    "latitude": 31.5215,
    "longitude": 74.4030,
    "altitude": 5000,
    "speed": 300,
    "heading": 90,
    "source": "receiver_lhe_1"
  }
}
```

---

## System Endpoints

### 1. Health Check
**Endpoint:** `GET /`

**Response: 200 OK**
```json
{
  "message": "Flight Tracker API is running!"
}
```

---

## Status Codes

- **200 OK** - Request successful  
- **201 Created** - Resource created successfully  
- **400 Bad Request** - Invalid request data  
- **404 Not Found** - Resource not found  
- **500 Internal Server Error** - Server error  

---

## Data Types

- **Coordinates:** WGS84 format (standard GPS)  
- **Altitude:** Feet above sea level  
- **Speed:** Knots  
- **Heading:** Degrees (0-360, 0=North, 90=East, 180=South, 270=West)  
- **Timestamps:** ISO 8601 format  

---

## Complete Workflow Example

```bash
# 1. Create a new flight
POST /api/flights
{
  "flightNumber": "PK405",
  "airline": "Air Blue", 
  "origin": "ISB",
  "destination": "KHI",
  "aircraftType": "A321",
  "scheduledDeparture": "2024-01-16T10:00:00.000Z",
  "scheduledArrival": "2024-01-16T12:00:00.000Z"
}

# 2. Send position data during flight
POST /api/tracking/position
{
  "flightNumber": "PK405",
  "latitude": 33.6167,
  "longitude": 73.0992,
  "altitude": 0,
  "speed": 0,
  "heading": 0,
  "source": "receiver_isb_1"
}

# 3. Track the flight in real-time
GET /api/tracking/PK405
GET /api/tracking/PK405/current

# 4. Complete the flight
POST /api/flights/68efeec96721bc52660d4ebf/complete

# 5. View archived data (flight log)
GET /api/flights/68efeec96721bc52660d4ebf/log
```

---

### Notes
- Flight numbers are case-insensitive  
- All timestamps are in UTC  
- Position data is automatically timestamped  
- Flight status updates automatically based on position data  
- Completed flights are archived with all tracking data
