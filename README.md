## Food rating (Express + Handlebars)

Server-rendered Express demo app for portfolio/demo use. No external database is required (data is in `db.js`).

### Run locally

```bash
npm install
npm start
```

Then open `http://localhost:3000`.

### Deploy (Render)

- **Service type**: Web Service
- **Build command**: `npm install`
- **Start command**: `npm start`
- **Health check path**: `/healthz`

The app listens on `PORT` (provided by Render) and falls back to `3000` locally.

