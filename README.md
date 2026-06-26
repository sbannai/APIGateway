# API Gateway

A lightweight API Gateway built with **Express.js** that routes incoming requests to multiple backend microservices.

The gateway acts as a single entry point for all frontend applications and forwards requests to their respective services.

---

## Features

* Centralized API Gateway
* Reverse Proxy for Microservices
* Environment Variable Configuration
* HTTP Request Logging using Morgan
* Easy to extend with new services
* Production Ready
* Lightweight and Fast

---

## Architecture

```
                 Frontend
                     │
                     ▼
            https://api.example.com
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
      /csr         /ams         /dl
        │            │            │
        ▼            ▼            ▼
   CSR Service   AMS Service   DL Service

        │
        ▼
     Other Services
   ───────────────────
   /dms
   /hrms
   /finance
   /inventory
   /crm
```

---

# Technology Stack

* Node.js
* Express.js
* express-http-proxy
* Morgan
* dotenv

---

# Project Structure

```
api-gateway/
│
├── index.js
├── package.json
├── .env
├── .gitignore
└── README.md
```

---

# Installation

Clone the repository

```bash
git clone <repository-url>

cd api-gateway
```

Install dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the project root.

```env
PORT=8080

HOME_DOMAIN=https://api.example.com

CSR_SERVICE=http://localhost:5001
AMS_SERVICE=http://localhost:5002
DL_SERVICE=http://localhost:5003
DMS_SERVICE=http://localhost:5004
HRMS_SERVICE=http://localhost:5005
FINANCE_SERVICE=http://localhost:5006
INVENTORY_SERVICE=http://localhost:5007
CRM_SERVICE=http://localhost:5008
```

---

# Running the Application

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# API Routes

| Gateway Route | Backend Service   |
| ------------- | ----------------- |
| /csr          | CSR Service       |
| /ams          | AMS Service       |
| /dl           | DL Service        |
| /dms          | DMS Service       |
| /hrms         | HRMS Service      |
| /finance      | Finance Service   |
| /inventory    | Inventory Service |
| /crm          | CRM Service       |

Example

```
GET /csr/api/users
```

will be proxied to

```
http://localhost:5001/api/users
```

---

# Logging

Morgan logs every request in the following format:

```
2026-06-26T10:20:45.233Z | GET /csr/api/users | 200 | 45 ms
```

---

# Adding a New Service

1. Add the service URL in `.env`

```env
PAYROLL_SERVICE=http://localhost:5010
```

2. Register the proxy

```javascript
app.use("/payroll", proxy(process.env.PAYROLL_SERVICE));
```

Done.

---

# Frontend Configuration

The frontend should **never** call backend services directly.

Instead, configure the frontend API base URL to point to the API Gateway.

Example

```
https://api.example.com
```

Instead of

```
http://localhost:5001
http://localhost:5002
http://localhost:5003
```

the frontend should call

```
/csr/api/...
/ams/api/...
/dl/api/...
```

Example using Axios

```javascript
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL
});
```

Environment

```env
VITE_API_BASE_URL=https://api.example.com
```

Example

```javascript
api.get("/csr/api/users");
api.post("/ams/api/login");
```

---

# Deployment

The API Gateway can be deployed behind Nginx.

```
Internet
     │
     ▼
Nginx (HTTPS)
     │
     ▼
Express API Gateway
     │
     ▼
Backend Services
```

Recommended

* Enable HTTPS
* Enable Gzip
* Enable HTTP/2
* Configure SSL Certificates
* Configure Rate Limiting
* Configure Request Timeouts

---

# Future Improvements

* JWT Authentication
* API Rate Limiting
* CORS Configuration
* Health Check Endpoint
* Request Validation
* Response Compression
* API Versioning
* Swagger Documentation
* Distributed Tracing
* Load Balancing
* Request Retry
* Circuit Breaker
* Metrics using Prometheus
* Grafana Dashboard

---

# License

MIT License
