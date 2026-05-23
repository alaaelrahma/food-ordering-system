# FreshBite — Food Ordering System

React + Bootstrap frontend, **Node.js microservices** backend, **MongoDB Atlas** database.

## Architecture (microservices)

```
Browser (React :3000)
        │
        ▼
   API Gateway (:5000)  ── proxies ──┬── Menu Service     (:5001)
        │                            ├── Auth Service     (:5002)
        │                            ├── Order Service    (:5003)
        │                            └── Contact Service  (:5004)
        │
        └──────────────────► MongoDB Atlas (cloud)
```

| Service | Port | Responsibility |
|---------|------|----------------|
| API Gateway | 5000 | Single entry point, routing, health checks |
| Menu Service | 5001 | Menu items (auto-seeds if empty) |
| Auth Service | 5002 | Register / login (JWT) |
| Order Service | 5003 | Place & list orders |
| Contact Service | 5004 | Contact form messages |

---

## Quick start (MongoDB Atlas)

### 1. Prerequisites

- Node.js 18+
- Free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account

### 2. Atlas setup

1. Create a **free M0 cluster**.
2. **Database Access** → add a database user.
3. **Network Access** → allow your IP or `0.0.0.0/0` for development.
4. **Connect** → Drivers → copy the connection string.

### 3. Backend

```powershell
cd backend
copy .env.example .env
```

Edit `backend\.env` and set `MONGODB_URI` to your Atlas string (database name: `food-ordering`).

```powershell
npm install
npm run install:services
npm run dev
```

Check: http://localhost:5000/api/health — all services `"status": "ok"`.

### 4. Frontend

```powershell
cd fronted
npm install
npm start
```

Open **http://localhost:3000**

---

## Fix "Request failed" errors

| Cause | Fix |
|-------|-----|
| Backend not running | `cd backend` → `npm run dev` |
| Atlas connection | Fix `MONGODB_URI` in `backend\.env`; check Atlas Network Access |
| Wrong API URL | Use CRA **proxy** (default); leave `REACT_APP_API_URL` empty in dev |
| Services starting | Wait 10s, refresh; open http://localhost:5000/api/health |

---

## Test checklist

1. http://localhost:5000/api/health → all services `ok`
2. http://localhost:5000/api/menu → JSON array of dishes
3. App **Menu** page loads items
4. **Cart** → place order → **Orders** shows it
5. **Contact** and **Login/Register** work

---

## Scripts

| Command | Where | What |
|---------|-------|------|
| `npm run install:all` | project root | Install dependencies |
| `npm run dev` | `backend/` | Start all microservices |
| `npm start` | `fronted/` | Start React app |

---

## 7 pages

Home · Menu · About · Cart · Orders · Contact · Login/Register

## Assignment criteria

- **React.js** with HTML, CSS, **Bootstrap**
- **Node.js** backend with **MongoDB** integration
