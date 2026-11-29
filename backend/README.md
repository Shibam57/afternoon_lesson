# After-School Backend — Mongoose

This backend is a Mongoose conversion of the uploaded Express backend. **All route files and `app.js` router mounts have been retained unchanged.** Existing frontend URLs, request bodies, and success/error response shapes are preserved.

## Setup

Requires Node.js >= 20.19.0 and an accessible MongoDB database.

```bash
npm install
cp .env.example .env
# Edit .env to use your own MongoDB URI, CORS origin, and JWT secret.
npm run create-admin  # Only when setting up an admin account for the first time.
npm run dev
```

Windows PowerShell: `Copy-Item .env.example .env`.

If you already have a working `.env` from your original project, **reuse it locally** (it was deliberately not packaged, because it contains credentials). This conversion uses the same `MONGODB_URI`, `DB_NAME`, `JWT_SECRET`, `CORS_ORIGIN`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` variables.

## Unchanged endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API status |
| GET | `/lessons` | List lessons |
| POST | `/lessons/post` | Create a lesson; bearer auth; `image` multipart upload |
| PUT | `/lessons/:id` | Update a lesson |
| GET | `/orders` | List orders |
| POST | `/orders` | Submit an order |
| GET | `/teachers` | List teachers |
| POST | `/teachers` | Create a teacher; bearer auth |
| GET | `/teachers/:id/lessons` | Teacher's lessons |
| GET | `/search?q=...` | Search lessons |
| GET | `/enrolment/:lessonid` | Count enrolments |
| POST | `/admin/login` | Admin login |

## Project layout

```text
backend/
├── app.js
├── index.js
├── controllers/
├── db/
│   ├── mongoDB.js          # mongoose.connect/disconnect
│   └── objectId.js         # Mongoose ObjectId conversion
├── models/
│   ├── Admin.js
│   ├── Lesson.js
│   ├── Order.js
│   └── Teacher.js
├── middleware/
├── routes/                 # Original files unchanged
├── scripts/createAdmin.js
├── public/images/          # Original uploaded lesson images
├── .env.example
├── package.json
└── package-lock.json
```

## Database and compatibility notes

- **Same collections**: models explicitly target `lesson`, `teacher`, `order`, and `admin`, avoiding Mongoose's default plural collection naming. Existing data is not migrated or renamed.
- **Same `_id` values**: Mongoose uses MongoDB ObjectIds. The project retains the original strict 24-hex-character ID validation.
- **Same API shapes**: `.lean()` and `versionKey: false` preserve the original plain JSON objects, without adding `__v`. Order items have `{ _id: false }` to avoid new nested IDs.
- **Same timestamps**: `createdAt` and `updatedAt` are maintained through Mongoose timestamps.
- **Same order workflow**: placing an order checks availability and creates an order. Lesson space updates remain a separate frontend/API step, as in the uploaded backend. This is not an atomic inventory reservation workflow.
- **Same static images**: `/images/...` is served from the preserved `public/images/` folder.
- Existing router access control remains exactly as uploaded. In particular, `PUT /lessons/:id` and `GET /orders` do not have the admin-auth middleware in the original router, so they still do not have it here.

## Security

Never commit your `.env` file. The provided `.env.example` has placeholders only. Set a strong `JWT_SECRET` and restrict `CORS_ORIGIN` in deployments.

## Verification

Run `npm install`, `npm run check`, and `npm run test:contracts` for syntax and route-contract tests; then start the server with MongoDB connected and manually test the routes against the frontend. The original `package-lock.json` was for the native-driver dependencies and was deliberately not included; `npm install` generates a new, matching lockfile. This environment could not reach the npm registry, so a full dependency installation and live MongoDB integration test have not been performed.
