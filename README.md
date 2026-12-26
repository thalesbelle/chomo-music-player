# Chromo - Music Streaming App

**Chromo** is a music streaming app where every song has a color. The interface changes with the mood of each track, so listeners can discover, organize and share music visually.

---

## Tech Stack

* **Language:** TypeScript
* **Front-end:** HTML5, CSS3, TypeScript
* **Back-end:** Node.js, Express, Socket.io (real-time)
* **Database:** MongoDB
* **Security:** JSON Web Token (JWT), password hashing
* **External Services:** Brevo API (verification and 2FA emails)

---

## Main Features

1. **Secure Authentication:** JWT login with optional two-factor authentication by email.
2. **Music Player:** Play, pause, skip, shuffle, repeat and queue.
3. **Color Moods:** Each track has a color that shapes the interface and filters recommendations.
4. **Search and Discovery:** Filters by artist, genre, album and mood.
5. **Playlists:** Create, edit and share playlists.
6. **Listen Together:** Real-time sessions where friends hear the same track.
7. **Artist Dashboard:** Song uploads, play counts and audience charts.
8. **Admin Panel:** User management, content approval and platform metrics.

---

## Team

| Member | Responsibilities |
|---|---|
| **Thales Bellé** | Database, authentication, admin panel, player, search, playlists, user interface |

---

## Folder Structure

```text
├── public/              # Static and client-side files
│   ├── components/
│   ├── images/
│   ├── pages/
│   ├── scripts/         # Compiled front-end JavaScript
│   └── styles/
├── src/
│   ├── client/          # Front-end TypeScript
│   ├── config/          # MongoDB and API settings
│   ├── controllers/
│   ├── middlewares/
│   ├── models/          # MongoDB schemas
│   ├── routes/
│   ├── utils/
│   ├── validators/
│   ├── app.ts           # Express setup
│   └── server.ts        # Server and Socket.io startup
├── .env.example
├── package.json
└── tsconfig.json        # TypeScript settings
```

---

## Getting Started

1. **Clone the repository:**
```bash
git clone https://github.com/thalesbelle/chomo-music-player.git
cd chomo-music-player
```
2. **Install dependencies:**
```bash
npm install
```
3. **Set up the database:** run MongoDB locally or create a MongoDB Atlas cluster.
4. **Configure the environment:** rename `.env.example` to `.env` and fill in your values.
5. **Build and start the server:**
```bash
npm run build
npm start
```

---

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Random string, 64+ characters |
| `TFAUTH_JWT_SECRET` | Random string for 2FA tokens |
| `TOKEN_EXPIRY` | Session duration in seconds |
| `SALT` | Password hashing cost (e.g. 12) |
| `SMTP_SERVER` | SMTP server |
| `SMTP_PORT` | SMTP port |
| `BREVO_LOGIN` | Brevo login |
| `BREVO_PASS` | Brevo password |
| `MAIL_SENDER` | Sender email address |
| `MAIL_NAME` | Sender display name |

---

**Developed to gain experience - 2026.**