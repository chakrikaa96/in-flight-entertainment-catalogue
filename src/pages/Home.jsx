import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <nav className="navbar">
        <h2 className="logo">✈ SkyFlix</h2>
        <div className="nav-buttons">
          <Link to="/login"><button>Login</button></Link>
          <Link to="/signup"><button>Sign Up</button></Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Entertainment Beyond the Clouds</h1>
        <p>Watch blockbuster movies, listen to music, explore e-books and enjoy premium entertainment throughout your journey.</p>
        <Link to="/signup"><button className="explore-btn">Start Exploring</button></Link>
      </section>

      <section className="categories">
        <div className="card"><img src="/movie.png" alt="Movies" /><h3>Movies</h3></div>
        <div className="card"><img src="/music.png" alt="Music" /><h3>Music</h3></div>
        <div className="card"><img src="/tv.png" alt="TV Shows" /><h3>TV Shows</h3></div>
        <div className="card"><img src="/ebook.png" alt="Ebooks" /><h3>E-Books</h3></div>
        <div className="card"><img src="/game.png" alt="Games" /><h3>Games</h3></div>
      </section>

      <footer className="footer"><p>© 2026 SkyFlix Airlines. All Rights Reserved.</p></footer>
    </>
  );
}

export default Home;
