import "./App.css";

const styles = [
  {
    name: "The Wide Leg",
    description: "Relaxed through the thigh with room to move.",
    category: "Wide leg",
  },
  {
    name: "The Straight",
    description: "A balanced silhouette from hip to hem.",
    category: "Straight",
  },
  {
    name: "The Bootcut",
    description: "Fitted through the thigh with a subtle flare.",
    category: "Bootcut",
  },
];

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">SEAMLINE</div>

        <nav>
          <a href="#shop">Shop denim</a>
          <a href="#fit">How it fits</a>
          <a href="#profile">My fit profile</a>
        </nav>

        <button className="outline-button">Sign in</button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">DENIM, RECONSIDERED</p>

            <h1>
              Find the fit
              <br />
              that fits you.
            </h1>

            <p className="hero-text">
              Explore denim by style, proportions, and fit—not just by a size
              chart.
            </p>

            <div className="hero-actions">
              <button className="primary-button">Build your fit profile</button>
              <button className="text-button">Explore denim →</button>
            </div>
          </div>

          <div className="hero-card">
            <div className="measurement-line line-one" />
            <div className="measurement-line line-two" />
            <div className="figure-placeholder">
              <span>YOUR</span>
              <strong>FIT</strong>
              <span>PROFILE</span>
            </div>
          </div>
        </section>

        <section className="intro-section" id="fit">
          <p className="eyebrow">A BETTER WAY TO SHOP</p>
          <h2>
            Because the same jeans
            <br />
            do not fit every body the same.
          </h2>
          <p>
            Seamline helps you compare denim styles on your proportions, then
            create a personalized fit when standard sizing falls short.
          </p>
        </section>

        <section className="styles-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow">START EXPLORING</p>
              <h2>Find your silhouette</h2>
            </div>

            <button className="text-button">View all styles →</button>
          </div>

          <div className="style-grid">
            {styles.map((style) => (
              <article className="style-card" key={style.name}>
                <div className="style-image">
                  <span>{style.category}</span>
                </div>

                <div className="style-info">
                  <h3>{style.name}</h3>
                  <p>{style.description}</p>
                  <button className="text-button">See the fit →</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="profile-banner" id="profile">
          <div>
            <p className="eyebrow">YOUR PROPORTIONS MATTER</p>
            <h2>See the difference a fit profile can make.</h2>
          </div>

          <button className="primary-button">Create my profile</button>
        </section>
      </main>
    </div>
  );
}

export default App;