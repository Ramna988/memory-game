# Memory Game

A web-based Memory Game developed collaboratively by **Beugre and Ramna** as part of the HackYourFuture (HYF) learning project.

The project combines a JavaScript frontend with a Node.js and Express backend. The backend provides card data through a REST API, while the frontend handles the game interface and interactions.

## Live Demo

- **Frontend:** https://memory-game-nine-teal.vercel.app
- **Backend API:** https://thie-ram-memory-game.onrender.com
- **Cards endpoint:** https://thie-ram-memory-game.onrender.com/api/cards

## Features

- Display six cards retrieved from the backend API.
- Flip cards to reveal their images.
- Select two cards and check whether they form a matching pair.
- Recognize matching pairs.
- Restart the game and play again.
- Load card information dynamically from the backend.

## Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)

### Backend

- Node.js
- Express.js
- Knex.js
- SQLite3
- CORS

### Deployment

- Vercel — Frontend
- Render — Backend

## Project Structure

```text
memory-game/
│
├── backend/
│   ├── migrations/
│   │   └── 20261223162232_create_cards_table.cjs
│   ├── seeds/
│   │   └── initial_cards.mjs
│   ├── db.js
│   ├── knexfile.cjs
│   ├── server.js
│   ├── test-db.mjs
│   ├── package.json
│   └── package-lock.json
│
├── images/
│   ├── cat.jpg
│   ├── dog.jpg
│   ├── goat.jpg
│   ├── hourglass.jpg
│   ├── sleepingface.jpg
│   └── swan.jpg
│
├── index.html
├── style.css
├── script.js
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Ramna988/memory-game.git
cd memory-game
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Start the backend server

For local development:

```bash
npm run dev
```

The API should be available at:

```text
http://localhost:3000
```

### 4. Open the frontend

Open `index.html` in your browser.

Make sure the backend server is running so the frontend can retrieve the cards from the API.

## Backend API

The backend exposes a REST API to provide card data.

### Get all cards

**Endpoint:**

```http
GET /api/cards
```

**Local URL:**

```text
http://localhost:3000/api/cards
```

**Production URL:**

```text
https://thie-ram-memory-game.onrender.com/api/cards
```

The endpoint returns card information in JSON format, including:

- `id` — Card identifier
- `name` — Card name
- `image_url` — Image URL

## Database

The project uses SQLite to store card information.

Knex.js manages database migrations and seeds.

- Migrations create the database structure.
- Seeds insert the initial card records.
- Database initialization takes place when the backend server starts.

**Deployment note:** The current Render deployment uses a SQLite database on the service filesystem. On the free instance, this storage is not persistent across certain restarts or redeployments. Initial seed data is recreated when the database is empty.

## Team & Responsibilities

This project is developed collaboratively by two team members.

| Team member | Main responsibility  |
| ----------- | -------------------- |
| Beugre      | Backend development  |
| Ramna       | Frontend development |

### Shared responsibilities

Both team members collaborate on:

- Project architecture and integration.
- Testing and debugging.
- GitHub code reviews and Pull Requests.
- Documentation.
- Coordination and project planning through Trello.

## Git Workflow

The team uses Git and GitHub to manage the development process.

The workflow includes:

1. Creating feature-specific branches.
2. Working independently on assigned tasks.
3. Committing changes with descriptive messages.
4. Pushing branches to GitHub.
5. Opening Pull Requests.
6. Reviewing and approving changes before merging.

## Deployment

The application is deployed using two services:

- **Frontend:** Vercel
- **Backend:** Render

The frontend communicates with the deployed backend API to retrieve the card data.

## Known Limitations

- The backend uses SQLite on Render's free filesystem, which does not guarantee permanent data persistence.
- The Vercel project was deployed through the Vercel CLI and is not automatically connected to GitHub. New frontend deployments must therefore be triggered manually.

## Learning Objectives

This project provides practical experience with:

- Frontend and backend development.
- REST API design and integration.
- Database management with SQLite and Knex.
- Git and GitHub collaboration.
- Branching and Pull Request workflows.
- Debugging and deployment.

---

**Developed as part of the HackYourFuture learning journey.**
