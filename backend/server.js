import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
const PORT = process.env.PORT || 3000;

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// HOME
app.get("/", (req, res) => {
  res.json({
    message: "Memory Game API is running!",
  });
});

// READ: Get all cards
app.get("/api/cards", async (req, res) => {
  try {
    const cards = await db("cards").select("*");

    res.status(200).json(cards);
  } catch (error) {
    console.error("Error fetching cards:", error);

    res.status(500).json({
      error: "Unable to retrieve cards",
    });
  }
});

// CREATE: Add cards
app.post("/api/cards", async (req, res) => {
  try {
    const { cards } = req.body;

    if (!Array.isArray(cards) || cards.length === 0) {
      return res.status(400).json({
        error: "Cards must be a non-empty array",
      });
    }

    const validCards = cards.every(
      (card) =>
        card &&
        typeof card.name === "string" &&
        card.name.trim() !== "" &&
        typeof card.image_url === "string" &&
        card.image_url.trim() !== "",
    );

    if (!validCards) {
      return res.status(400).json({
        error: "Each card must have a name and image_url",
      });
    }

    const newCards = await db("cards").insert(cards).returning("*");

    res.status(201).json(newCards);
  } catch (error) {
    console.error("Error creating cards:", error);

    res.status(500).json({
      error: "Unable to create cards",
    });
  }
});

// UPDATE: Modify one card
app.put("/api/cards/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, image_url } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid card ID",
      });
    }

    if (
      typeof name !== "string" ||
      name.trim() === "" ||
      typeof image_url !== "string" ||
      image_url.trim() === ""
    ) {
      return res.status(400).json({
        error: "Both name and image_url are required",
      });
    }

    const affectedRows = await db("cards").where({ id }).update({
      name: name.trim(),
      image_url: image_url.trim(),
    });

    if (affectedRows === 0) {
      return res.status(404).json({
        error: "Card not found",
      });
    }

    const updatedCard = await db("cards").where({ id }).first();

    res.status(200).json(updatedCard);
  } catch (error) {
    console.error("Error updating card:", error);

    res.status(500).json({
      error: "Unable to update card",
    });
  }
});

// DELETE: Remove one card
app.delete("/api/cards/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid card ID",
      });
    }

    const deletedRows = await db("cards").where({ id }).del();

    if (deletedRows === 0) {
      return res.status(404).json({
        error: "Card not found",
      });
    }

    res.status(200).json({
      message: `Card ${id} deleted successfully`,
    });
  } catch (error) {
    console.error("Error deleting card:", error);

    res.status(500).json({
      error: "Unable to delete cards",
    });
  }
});

// INITIALIZE DATABASE AND START SERVER
async function startServer() {
  try {
    // Run pending migrations
    await db.migrate.latest();
    console.log("Database migrations completed.");

    // Insert initial cards only if the table is empty
    await db.seed.run();
    console.log("Database seeds completed.");

    // Start the server after database initialization
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to initialize the database:", error);
    process.exit(1);
  }
}

startServer();
