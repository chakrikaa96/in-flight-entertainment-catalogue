import { Link, useNavigate } from "react-router-dom";

const categories = [
  { title: "Movies", category: "movie", image: "/movie.png" },
  { title: "Music", category: "music", image: "/music.png" },
  { title: "TV Shows", category: "tvshow", image: "/tv.png" },
  { title: "E-Books", category: "ebook", image: "/ebook.png" },
  { title: "Games", category: "game", image: "/game.png" },
];

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("skyflixUser") || "{}");

  function logout() {
    localStorage.removeItem("skyflixUser");
    navigate("/login");
  }

  return (
    <main className="dashboard-page">
      <nav className="navbar dashboard-nav">
        <h2 className="logo">✈ SkyFlix</h2>
        <div className="nav-buttons">
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <section className="dashboard-hero">
        <h1>Welcome{user.name ? `, ${user.name}` : ""}</h1>
        <p>Choose a category and start exploring your in-flight entertainment.</p>
      </section>

      <section className="categories dashboard-grid">
        {categories.map((item) => (
          <Link className="card category-link" key={item.category} to={`/category/${item.category}`}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
          </Link>
        ))}
      </section>
    </main>
  );
}

export default Dashboard;
