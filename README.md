# ☁️ Cloud Fragments Microservice - Full-Stack AWS Cloud Application

![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2F%20Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![AWS S3](https://img.shields.io/badge/Storage-AWS%20S3-569A31?style=for-the-badge&logo=amazons3&logoColor=white)
![AWS DynamoDB](https://img.shields.io/badge/Database-AWS%20DynamoDB-4053D6?style=for-the-badge&logo=amazondynamodb&logoColor=white)
![AWS Cognito](https://img.shields.io/badge/Auth-AWS%20Cognito%20OIDC-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white)
![Docker](https://img.shields.io/badge/Container-Docker%20%2F%20Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Testing](https://img.shields.io/badge/Testing-Jest%20%26%20Hurl-C21325?style=for-the-badge&logo=jest&logoColor=white)

An enterprise cloud-native microservice application built by **[Abbas Hussein](https://github.com/ashussein1)**. This full-stack system provides secure, scalable multi-format data fragment storage, real-time data conversion, identity authentication via **AWS Cognito OIDC**, object storage in **AWS S3**, and NoSQL metadata persistence in **AWS DynamoDB**.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    Client["📱 Frontend SPA (Parcel + OIDC Client)"] -->|1. Authenticate| Cognito["🔐 AWS Cognito (Hosted UI / OIDC)"]
    Cognito -->|2. Return JWT ID Token| Client
    Client -->|3. REST API Requests + Bearer Token| Express["⚡ Express 5 Microservice API"]
    Express -->|4. Verify JWT JWKS| Cognito
    Express -->|5. Store / Query Metadata| DynamoDB[("🗄️ AWS DynamoDB (NoSQL Metadata)")]
    Express -->|6. Store / Retrieve Raw Objects| S3[("📦 AWS S3 (Bucket Data Storage)")]
```

---

## 🌟 Key Features

### 🔌 **1. Microservice Backend (`/backend`)**
- **Multi-Mime Type Storage**: Supports Plain Text (`text/plain`), Markdown (`text/markdown`), HTML (`text/html`), JSON (`application/json`), and Images (`image/png`, `image/jpeg`, `image/webp`, `image/avif`, `image/gif`).
- **Dynamic Format Conversion**: On-the-fly conversion between formats (e.g., Markdown -> HTML, Image format transcoding).
- **Cloud Native Infrastructure**:
  - **AWS S3 Integration**: High-durability object storage for fragment payloads (`@aws-sdk/client-s3`).
  - **AWS DynamoDB Persistence**: Fast NoSQL database indexing for metadata, sizes, ownership, and revision dates (`@aws-sdk/lib-dynamodb`).
  - **AWS Cognito Security**: OIDC JWT verification via `aws-jwt-verify` and Passport Bearer strategies.
- **Observability & Health Checks**: Structured JSON logging (`Pino`), health endpoints (`/v1/health`), and graceful shutdown listeners (`stoppable`).
- **Comprehensive Test Suite**: Unit testing with **Jest** & **Supertest** + API Integration testing with **Hurl**.

### 💻 **2. Frontend Web Application (`/frontend`)**
- **Single-Page App Client**: Fast web interface built with **Parcel** and modern ES modules.
- **OIDC Authentication Flow**: Seamless sign-in / sign-out integration with AWS Cognito Hosted UI (`oidc-client-ts`).
- **Real-Time API Interactivity**: Synchronizes authenticated requests with the backend microservice to fetch, preview, and upload fragments.

---

## 📂 Repository Structure

```text
cloud-fragments-microservice-app/
├── README.md                            # Full-stack architecture & deployment guide
├── docker-compose.yml                   # Container orchestration (API + Web Client)
├── .gitignore                           # Root Git ignore rules
├── backend/                             # Express REST API Microservice
│   ├── Dockerfile                       # Multi-stage production container build
│   ├── package.json                     # Node dependencies & test scripts
│   ├── env.jest                         # Jest test environment settings
│   ├── src/
│   │   ├── app.js                       # Express app configuration & middleware
│   │   ├── index.js                     # Server entry point & startup
│   │   ├── auth/                        # AWS Cognito & Passport auth strategies
│   │   ├── model/                       # Fragment data model & DynamoDB/S3 abstractions
│   │   └── routes/                      # API endpoint definitions (/v1/fragments)
│   └── tests/                           # Unit tests & Hurl integration tests
└── frontend/                            # Web UI Single Page Application
    ├── index.html                       # HTML application container
    ├── package.json                     # Frontend build scripts (Parcel)
    └── src/
        ├── app.js                       # Main application DOM controller
        ├── auth.js                      # AWS Cognito OIDC user manager
        └── api.js                       # Fetch client wrapper for backend API
```

---

## 🔌 REST API Specifications

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/v1/health` | Service health status check | ❌ |
| `GET` | `/v1/fragments` | Fetch all fragment IDs & metadata for authenticated user | ✅ |
| `GET` | `/v1/fragments/:id` | Retrieve raw fragment data by ID | ✅ |
| `GET` | `/v1/fragments/:id/info` | Retrieve metadata summary for specific fragment | ✅ |
| `POST` | `/v1/fragments` | Create a new data fragment (Text, Markdown, JSON, Image) | ✅ |
| `PUT` | `/v1/fragments/:id` | Update existing fragment payload | ✅ |
| `DELETE` | `/v1/fragments/:id` | Delete fragment object from S3 & DynamoDB | ✅ |

---

## 🛠️ Local Development & Running

### 1. Prerequisites
- **Node.js 20+ LTS**
- **Docker Desktop** (Optional for container deployment)

### 2. Environment Setup

Create `.env` inside `backend/`:
```env
PORT=8080
LOG_LEVEL=debug
AWS_REGION=us-east-1
AWS_COGNITO_POOL_ID=us-east-1_XXXXX
AWS_COGNITO_CLIENT_ID=XXXXXXXXXXXXXXXXX
AWS_S3_BUCKET_NAME=your-s3-bucket-name
DYNAMODB_TABLE_NAME=fragments
```

Create `.env` inside `frontend/`:
```env
API_URL=http://localhost:8080
AWS_COGNITO_POOL_ID=us-east-1_XXXXX
AWS_COGNITO_CLIENT_ID=XXXXXXXXXXXXXXXXX
OAUTH_SIGN_IN_REDIRECT_URL=http://localhost:1234
```

### 3. Run Locally with NPM

**Backend API**:
```bash
cd backend
npm install
npm run dev
```

**Frontend SPA**:
```bash
cd frontend
npm install
npm start
```

### 4. Run with Docker Compose
```bash
docker-compose up --build
```

---

## 🧪 Testing

Run backend unit and integration test suites:
```bash
cd backend
npm test               # Run Jest unit test suite
npm run coverage       # Generate test coverage reports
npm run test:integration # Run Hurl API integration tests
```

---

## 👤 Author

**Abbas Hussein**  
- **GitHub**: [@ashussein1](https://github.com/ashussein1)
