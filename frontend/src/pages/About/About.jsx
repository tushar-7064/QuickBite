import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-content">
          <span className="about-badge">
            About QuickBite
          </span>

          <h1>
            Delicious Food,
            <br />
            <span>Smarter Choices.</span>
          </h1>

          <p>
            Discover your favorite restaurants and explore a wide variety of delicious meals with QuickBite. Enjoy a simple, fast, and convenient food ordering experience. From tasty snacks to satisfying meals, find everything you love in one place. We bring quality food and convenience together to make every order special. Enjoy easy ordering, reliable delivery, and great food at your fingertips. QuickBite – Your favorite food, just a few clicks away!
          </p>

          <p>
            Our goal is to make food ordering faster,
            easier, and more personalized for every customer.
          </p>

          <div className="about-features">
            <div>
              <h3>🤖 AI Powered</h3>
              <p>Personalized food recommendations.</p>
            </div>

            <div>
              <h3>🍔 Quality Food</h3>
              <p>Discover restaurants and delicious meals.</p>
            </div>

            <div>
              <h3>⚡ Fast Delivery</h3>
              <p>Quick and convenient food delivery.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;