import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchItems } from "../services/api";

const labels = {
  movie: "Movies",
  music: "Music",
  tvshow: "TV Shows",
  ebook: "E-Books",
  game: "Games",
};

const fallbackItems = {
  movie: [
    { title: "Sky Action", description: "A high-energy blockbuster for your journey.", rating: 4.5 },
    { title: "Cloud Romance", description: "A feel-good romantic drama.", rating: 4.2 },
  ],
  music: [
    { title: "Chill Flight Mix", description: "Relaxing songs for travel.", rating: 4.7 },
    { title: "Top Hits", description: "Popular tracks across genres.", rating: 4.4 },
  ],
  tvshow: [
    { title: "Travel Diaries", description: "Short episodes from around the world.", rating: 4.3 },
    { title: "Comedy Cabin", description: "Light comedy for long flights.", rating: 4.1 },
  ],
  ebook: [
    { title: "Business Class Reads", description: "Productivity and business stories.", rating: 4.6 },
    { title: "Mystery at 30,000 ft", description: "A quick mystery novella.", rating: 4.0 },
  ],
  game: [
    { title: "Puzzle Pilot", description: "Brain puzzles for passengers.", rating: 4.5 },
    { title: "Cloud Runner", description: "A simple arcade game.", rating: 4.2 },
  ],
};

function Category() {
  const { category } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadItems() {
      try {
        setLoading(true);
        const data = await fetchItems(category);
        if (!ignore) setItems(data.length ? data : fallbackItems[category] || []);
      } catch (err) {
        if (!ignore) {
          setError("MongoDB/backend is not connected, so demo items are shown.");
          setItems(fallbackItems[category] || []);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadItems();
    return () => {
      ignore = true;
    };
  }, [category]);

  return (
    <main className="dashboard-page">
      <nav className="navbar dashboard-nav">
        <h2 className="logo">✈ SkyFlix</h2>
        <div className="nav-buttons">
          <Link to="/dashboard"><button>Dashboard</button></Link>
        </div>
      </nav>

      <section className="dashboard-hero small-hero">
        <h1>{labels[category] || "Catalogue"}</h1>
        <p>Browse available entertainment in this category.</p>
      </section>

      {loading && <p className="status-text">Loading...</p>}
      {error && <p className="warning-text">{error}</p>}

      <section className="items-grid">
        {items.map((item) => (
          <article className="item-card" key={item._id || item.title}>
            {item.imageUrl && <img src={item.imageUrl} alt={item.title} />}
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span>⭐ {item.rating || 0}/5</span>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Category;
