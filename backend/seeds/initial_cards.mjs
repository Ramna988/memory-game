export const seed = async (knex) => {
  // Check if cards already exist
  const existingCards = await knex("cards").first();

  // Do not insert cards again if the table is not empty
  if (existingCards) {
    console.log("Cards already exist. Seed skipped.");
    return;
  }

  // Insert initial cards
  await knex("cards").insert([
    {
      name: "Fox",
      image_url:
        "https://images.unsplash.com/photo-1516934024742-b461fba47600?w=400",
    },
    {
      name: "Owl",
      image_url:
        "https://images.unsplash.com/photo-1543549790-8b5f4a028cfb?w=400",
    },
    {
      name: "Panda",
      image_url:
        "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400",
    },
    {
      name: "Koala",
      image_url:
        "https://images.unsplash.com/photo-1459262838948-3e2de6c1ec80?w=400",
    },
    {
      name: "Turtle",
      image_url:
        "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=400",
    },
    {
      name: "Dolphin",
      image_url:
        "https://images.unsplash.com/photo-1570481662006-a3a1374699e8?w=400",
    },
  ]);

  console.log("Initial cards inserted successfully.");
};
