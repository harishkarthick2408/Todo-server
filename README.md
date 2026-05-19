# TaskFlow Server

## Description
Backend API for the TaskFlow task management app. Provides authenticated task CRUD (no deletion) for each Firebase user.

## Tech Stack
- Node.js
- Express
- MongoDB + Mongoose
- Firebase Admin SDK

## Setup
1. Install dependencies:
   - `npm install`
2. Create `.env` using the template below.
3. Start the server:
   - `npm run dev`

## Environment Variables
| Variable | Description |
| --- | --- |
| PORT | Server port (default 5000) |
| MONGODB_URI | MongoDB Atlas connection string |
| FIREBASE_PROJECT_ID | Firebase project ID |
| FIREBASE_CLIENT_EMAIL | Firebase service account client email |
| FIREBASE_PRIVATE_KEY | Firebase service account private key (escaped newlines) |
| CLIENT_ORIGIN | Allowed CORS origin for the frontend |

## API Endpoints
| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| GET | /health | Health check | No |
| GET | /api/tasks | Get tasks for authenticated user | Yes |
| POST | /api/tasks | Create a task | Yes |
| PATCH | /api/tasks/:id | Update task fields | Yes |

## Assumptions and Decisions
- No admin role or role-based access is used.
- Each task belongs to the authenticated user by Firebase `uid`.
- Tasks can be created and updated only; deletion is out of scope.
- No due dates, priorities, or assignees are supported.
- Status can be changed freely between all states.
- Firebase ID token is sent in `Authorization: Bearer <token>`.
- CORS allows `http://localhost:5173`.

## Firebase Setup Note
1. Create a Firebase project at https://console.firebase.google.com.
2. Enable Google Sign-In under Authentication -> Sign-in methods.
3. Add `http://localhost:5173` as an authorized domain.
4. Generate a service account key from Project Settings -> Service Accounts.
5. Copy the service account values into the `.env` file.

## .env Template
```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/taskdb?retryWrites=true&w=majority
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
CLIENT_ORIGIN=http://localhost:5173
```
