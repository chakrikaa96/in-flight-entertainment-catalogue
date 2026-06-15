const mongoose = require("mongoose");
require("dotenv").config();
const Item = require("./models/Item");

const items = [
  { title: "Sky Action", category: "movie", description: "A high-energy blockbuster for your journey.", rating: 4.5 },
  { title: "Cloud Romance", category: "movie", description: "A feel-good romantic drama.", rating: 4.2 },
  { title: "Chill Flight Mix", category: "music", description: "Relaxing songs for travel.", rating: 4.7 },
  { title: "Top Hits", category: "music", description: "Popular tracks across genres.", rating: 4.4 },
  { title: "Travel Diaries", category: "tvshow", description: "Short episodes from around the world.", rating: 4.3 },
  { title: "Business Class Reads", category: "ebook", description: "Productivity and business stories.", rating: 4.6 },
  { title: "Puzzle Pilot", category: "game", description: "Brain puzzles for passengers.", rating: 4.5 },
];

async function seed() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI missing. Add backend/.env first.");
  }

  await mongoose.connect(process.env.MONGO_URI);
  await Item.deleteMany({});
  await Item.insertMany(items);
  console.log("✅ Demo items added to MongoDB");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
