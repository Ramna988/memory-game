# Thie-RAM Memory Game

A memory card game built by **Ramna and Beugre** as a HackYourFuture Foundation Project.

**Play the game:** https://memory-game-backend-tawny.vercel.app/

## About the project

The goal is to find all matching pairs of animal pictures.

The game has 12 cards: 6 different pictures, and each picture appears twice. At the beginning, all cards are face down. The player turns over two cards at a time and tries to remember where each picture is.

This project helped us practise frontend and backend development and understand how they communicate through an API.

## How to play

1. Open the game using the link above.
2. Select a card to reveal its picture.
3. Select another card.
4. If the pictures match, they stay visible.
5. If they do not match, they are hidden again.
6. Continue until all pairs are found.
7. Select **Restart** to start a new game.

The game also shows the number of reveals and the time. A message appears when the player finds all pairs.

## Technologies

| Technology | How we use it |
| --- | --- |
| HTML | Builds the structure of the game page. |
| CSS | Styles the page and cards, including the flip animation. |
| JavaScript | Controls the game and sends requests to the API. |
| Node.js | Runs the backend JavaScript code. |
| Express | Creates the backend server and API routes. |
| SQLite | Stores the card information. |
| Knex | Helps the backend communicate with SQLite and manage database migrations. |
| Git and GitHub | Help us save our code and work together. |
| Vercel | Hosts the frontend. |
| Render | Hosts the backend API. |

## How the application works

The frontend and backend are separate parts of the application.

1. The frontend is opened in the player's browser.
2. JavaScript uses `fetch()` to request the cards from the backend.
3. The Express API receives the request.
4. The backend uses Knex to get the cards from the SQLite database.
5. The API sends the card information back as JSON.
6. The frontend uses this information to display the game.

### Our architecture

```text
Player's browser
      |
      | fetch() request
      v
Frontend (HTML, CSS, JavaScript)
      |
      | GET /api/cards
      v
Backend (Node.js and Express)
      |
      | Knex
      v
SQLite database
      |
      | Card information
      v
JSON response to the frontend
```
## arborescence 
```
memory-game/
│
├── index.html
├── style.css
├── script.js
├── images/
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── knexfile.cjs
│   ├── migrations/
│   ├── seeds/
│   └── package.json
│
├── README.md
└── .gitignore
```
## Live links

- **Frontend:** https://memory-game-backend-tawny.vercel.app/
- **Backend:** https://thie-ram-memory-game.onrender.com
- **Cards API:** https://thie-ram-memory-game.onrender.com/api/cards
- **GitHub repository:** https://github.com/Ramna988/memory-game

You can open the cards API link in a browser to see the card data returned by the backend.

## Run the backend on your computer

You need Node.js and npm installed.

1. Clone the repository:

   ```bash
   git clone https://github.com/Ramna988/memory-game.git
   ```

2. Open the project folder:

   ```bash
   cd memory-game
   ```

3. Go to the backend folder:

   ```bash
   cd backend
   ```

4. Install the dependencies:

   ```bash
   npm install
   ```

5. Start the backend in development mode:

   ```bash
   npm run dev
   ```

The backend normally runs locally on port `3000`.

Open this address to check the API:

```text
http://localhost:3000/api/cards
```

If `npm run dev` is not available in your local version, check the `scripts` section in `backend/package.json` and use the start command defined there.

## Open the frontend

Open the project's `index.html` file in a browser. You can also use the Live Server extension in Visual Studio Code.

The current frontend is configured to request card data from the deployed Render API. To test a local backend instead, check the API URL in `script.js` and use:

```text
http://localhost:3000/api/cards
```

Remember to use the deployed Render API URL again before deploying the frontend.

## Teamwork

We divided the main responsibilities by area:

- **Ramna — Frontend:** page structure, design, card display and game interactions.
- **Beugre — Backend and database:** Node.js, Express, API routes, SQLite and Knex.

We also worked together on the project architecture, connecting the frontend to the backend, testing, fixing problems, reviewing code and preparing the presentation.

We used Trello to organise tasks and GitHub branches and Pull Requests to share and review our changes before merging them into the main branch.

## Testing

During development, we checked that:

- The API returns the card information.
- The animal pictures appear in the game.
- Cards can be turned over.
- Matching pairs stay visible.
- Non-matching cards are hidden again.
- The reveal counter and timer work.
- The winning message appears when all pairs are found.
- The Restart button starts a new game.
- The deployed frontend can get card data from the deployed backend.

## Known limitation

The current backend uses SQLite on the Render free service. Its local file storage may not be permanent after a restart or a new deployment. The project adds the initial cards again when the database table is empty.

This is suitable for the current project demonstration, but a future version that saves player scores or other user data should use persistent database storage.

## Possible future improvements

- Add different difficulty levels.
- Add more card themes.
- Save the best scores in a database.
- Add a leaderboard.
- Improve accessibility and the mobile experience.

---

**Built by Ramna and Beugre — HackYourFuture Foundation Project.**
