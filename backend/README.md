# Fragments Backend API

This is the backend REST API for the **Fragments service**, built using Node.js and Express. It provides a simple health check endpoint and will be the foundation for future backend features.

---

## Requirements

Before running this project, make sure you have the following installed:

- **Node.js** (active LTS version)
- **npm** (comes with Node.js)
- **curl** (or `curl.exe` on Windows PowerShell)
- **jq**
- **VSCode**

---

## Setup

1. **Clone the repository:**

```bash
git clone git@github.com:<YOUR_GITHUB_USERNAME>/fragments.git
cd fragments
```

2. Install dependencies:

npm install

3. Create a .env.debug file in the project root (same level as package.json) with:

FRAGMENTS_LOG_LEVEL=debug

This ensures our logs show debug-level messages when running in development.

Available Scripts

npm run lint Runs ESLint to check code quality. Fix any issues before continuing.

npm start Starts the server normally on port 8080.
npm run dev Starts the server in watch mode. Automatically restarts when code changes.
npm run debug Starts the server in watch + debug mode on port 9229. You can attach VSCode to inspect code.

Running the Server

1. Normal start:

npm start

Open your browser and go to http://localhost:8080.

You should see JSON like:

{
"status": "ok",
"description": "fragments service running normally",
"author": "YOUR NAME",
"githubUrl": "https://github.com/YOUR_GITHUB_USERNAME/fragments",
"version": "0.0.1",
"timestamp": "2026-01-02T16:07:54.483Z"
}

2. Dev mode (automatic restart on changes):

npm run dev

Edit a file in src/ → the server will restart automatically.

3. Debug mode (attach VSCode):

npm run debug

Open VSCode Run & Debug, select Debug via npm run debug, and start.

Set breakpoints in your code (like the Health Check route in src/app.js).

Open browser or curl to trigger the breakpoint.

Testing the API

Using curl:

# Windows PowerShell

curl.exe -s http://localhost:8080 | jq

Checking headers:

curl.exe -i http://localhost:8080

Look for Cache-Control: no-cache and Access-Control-Allow-Origin: \* headers.

Project Structure
fragments/
│ package.json
│ package-lock.json
│ .env.debug
│ .prettierrc
│ .prettierignore
│ .vscode/
│ src/
│ app.js
│ server.js
│ logger.js

src/app.js → Express app, routes, middleware

src/server.js → Starts server with graceful shutdown

src/logger.js → Pino logger configuration
