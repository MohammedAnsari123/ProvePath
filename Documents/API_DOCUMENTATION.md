# ProvePath — Practical API Developer Guide

- **Project:** ProvePath (*Don't Just Claim Skills. Prove Them.*)
- **Document Purpose:** Practical developer guide for authenticating, calling, testing, and troubleshooting ProvePath APIs. For the full endpoint contract, see [API_SPECIFICATION.md](../docs/api/API_SPECIFICATION.md).
- **Version:** `0.1.0`
- **Last Updated:** `2026-12-06`
- **Related Documents:** [API_SPECIFICATION.md](../docs/api/API_SPECIFICATION.md) | [SETUP_GUIDE.md](SETUP_GUIDE.md) | [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md)

---

## Table of Contents
1. [Base URLs & Headers](#1-base-urls--headers)
2. [Authentication & Token Refresh Flow](#2-authentication--token-refresh-flow)
3. [cURL Examples](#3-curl-examples)
4. [JavaScript `fetch` / Axios Usage](#4-javascript-fetch--axios-usage)
5. [Error Handling & Status Codes](#5-error-handling--status-codes)
6. [Suggested Postman Collection Structure](#6-suggested-postman-collection-structure)
7. [Troubleshooting API Issues](#7-troubleshooting-api-issues)

---

## 1. Base URLs & Headers

| Service | Local URL | Production Pattern |
| :--- | :--- | :--- |
| **Node.js API** | `http://localhost:4000/api/v1` | `https://<node-api>.up.railway.app/api/v1` |
| **Python AI Service** | `http://localhost:8000` | `https://<ai-service>.up.railway.app` |

**Standard Headers:**
- `Content-Type: application/json`
- `Authorization: Bearer <accessToken>` (for protected `backend-node` endpoints)
- `X-Internal-Service-Key: <AI_SERVICE_INTERNAL_KEY>` (for Node → Python internal calls)

---

## 2. Authentication & Token Refresh Flow

1. Call `POST /api/v1/auth/login` (student) or `POST /api/v1/auth/admin/login` (admin).
2. Store the returned `data.accessToken` in memory (Zustand store). The browser automatically receives an `HttpOnly` refresh cookie.
3. Attach `Authorization: Bearer <accessToken>` on subsequent API requests.
4. When `401 Unauthorized` is returned due to token expiration, call `POST /api/v1/auth/refresh` with `credentials: 'include'` (or Axios `withCredentials: true`) to rotate the refresh token and obtain a new `accessToken`.
5. Call `POST /api/v1/auth/logout` to revoke the refresh token in MongoDB and clear the cookie.

---

## 3. cURL Examples

### Health Check
```bash
curl -s http://localhost:4000/api/v1/health
```

### Student Login
```bash
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"email":"student@provepath.local","password":"Password123!"}'
```

### List Skills & Start Assessment
```bash
curl -s http://localhost:4000/api/v1/skills

curl -X POST http://localhost:4000/api/v1/attempts/assessment/<ASSESSMENT_ID>/start \
  -H "Authorization: Bearer <ACCESS_TOKEN>"
```

### Call Python AI Service Directly (Internal Key Required)
```bash
curl -X POST http://localhost:8000/api/v1/explanations \
  -H "Content-Type: application/json" \
  -H "X-Internal-Service-Key: <AI_SERVICE_INTERNAL_KEY>" \
  -d '{
    "questionPrompt": "What does typeof null evaluate to?",
    "questionType": "mcq",
    "studentAnswer": "null",
    "expectedSummary": "object",
    "isCorrect": false,
    "topicName": "Variables & Data Types"
  }'
```

---

## 4. JavaScript `fetch` / Axios Usage

```javascript
// Fetch example with credentials for refresh cookie support
const res = await fetch('http://localhost:4000/api/v1/auth/me', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${accessToken}`,
  },
  credentials: 'include',
});
const json = await res.json();
if (!json.success) {
  throw new Error(`${json.error?.code}: ${json.message}`);
}
```

In `Frontend-user/src/services/apiClient.js` and `Frontend-admin/src/services/apiClient.js`, Axios is configured with `baseURL: import.meta.env.VITE_API_URL` and `withCredentials: true`.

---

## 5. Error Handling & Status Codes

All `backend-node` errors return:
```json
{
  "success": false,
  "message": "Insufficient permissions",
  "error": {
    "code": "FORBIDDEN"
  }
}
```

| Status | Typical Cause | Resolution |
| :--- | :--- | :--- |
| `400` / `422` | Zod schema validation failure | Check required fields and formats in `API_SPECIFICATION.md` |
| `401` | Missing/expired Bearer JWT | Re-login or call `POST /api/v1/auth/refresh` |
| `403` | Student token calling `/api/v1/admin/*` | Login via `POST /api/v1/auth/admin/login` with an `Admin` account |
| `429` | Exceeded 60 auth requests / 15 min | Wait for rate-limit window reset |

---

## 6. Suggested Postman Collection Structure

Organize Postman folders to match `backend-node/src/routes/index.js`:
1. `01 - Health` (`GET /health`)
2. `02 - Auth (Student & Admin)` (`register`, `login`, `admin/login`, `refresh`, `me`, `logout`)
3. `03 - Users & Onboarding` (`GET /users/profile`, `PUT /users/onboarding`)
4. `04 - Catalog (Skills, Topics, Assessments)`
5. `05 - Assessment Engine (Start, Sanitized Questions, Autosave, Submit, Submissions, Results)`
6. `06 - Improvement & Analytics (Gaps, Roadmap, Practice, History, Progress)`
7. `07 - Credentials, Evidence & Public Profiles`
8. `08 - Admin Console (/admin/dashboard, /admin/students, /admin/attempts)`
9. `09 - Python AI Service (localhost:8000)`

---

## 7. Troubleshooting API Issues

- **`401` on Admin Console immediately after login:** Ensure `Frontend-admin` calls `/api/v1/auth/admin/login` (not `/auth/login`) and stores the token in `adminAuthStore`.
- **`403 Forbidden` on `/api/v1/admin/*`:** A student JWT (`role: 'student'`) is being sent. Clear local storage / cookies and sign in with an admin account.
- **CORS blocked in browser:** Verify `CORS_ORIGINS` in `backend-node/.env` includes both `http://localhost:5173` and `http://localhost:5174`.
- **Judge0 returns `Unconfigured`:** Set `JUDGE0_API_KEY` in `backend-node/.env` for live code execution.
