# Social Media Backend (Express + MongoDB)

## Quick start

1. Create an `.env` file in `server/` with:

```
PORT=5000
MONGODB_URI=mongodb+srv://devpulseweb:devpulseweb@socailmedia.dqw1wnw.mongodb.net/?appName=socailmedia
```

2. Install deps and start dev server:

```
npm install
npm run dev
```

The API will be available at `http://localhost:5000`.

## Endpoints
- `GET /health` — health check
- `GET /api/users` — list users
- `POST /api/users` — create user
- `GET /api/posts` — list posts
- `POST /api/posts` — create post

## Notes
- Uses Mongoose for models and CRUD.
- CORS enabled for local development.
