import "../styles/Hero.css";


function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="hero-greeting">
          Welcome to our little kitchen! 🍓
        </p>

        <h1>
          A little cooking,
          <span> a lot of love.</span>
        </h1>

        <p className="hero-description">
          Discover yummy recipes, share your favorites,
          and make something delicious. Everyone is
          welcome in our kitchen!
        </p>

        <div className="hero-buttons">
          <button className="explore-button">
            Explore Recipes
          </button>

          <button className="share-button">
            Share a Recipe
          </button>
        </div>

      </div>

    </section>
  );
}

export default Hero;
