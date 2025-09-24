# Mastisk Backend

A minimal Express + MongoDB boilerplate.

## Scripts
- `npm run dev` - start in dev with nodemon
- `npm start` - start in production
- `npm test` - run tests

## Env
Copy `.env.example` to `.env` and fill values.

```env
PORT=4000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/mastisk
JWT_SECRET=change_me
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

## Structure
```
Backend/
  controllers/
  db/
  middlewares/
  models/
  routes/
  utils/
  validators/
  app.js
  index.js
  package.json
```

## Quick start
```bash
npm install
npm run dev
```

Open http://localhost:4000/health to test.
