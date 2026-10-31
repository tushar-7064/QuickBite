import { Link } from "react-router-dom";
import { FaRobot, FaArrowRight } from "react-icons/fa";
import heroImage from "../../assets/images/hero-food.png";

import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <span className="hero-badge">
            🚀 AI Powered Food Delivery
          </span>

          <h1>
            Delicious Food
            <br />
            Delivered
            <span> Smarter</span>
          </h1>

          <p>
            Experience the next generation of food delivery with Artificial
            Intelligence. Discover personalized meals, lightning-fast delivery,
            and your favorite restaurants—all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/restaurants" className="primary-btn">
              Order Now
              <FaArrowRight />
            </Link>

            <Link to="/ai" className="secondary-btn">
              <FaRobot />
              AI Assistant
            </Link>
          </div>

          <div className="hero-stats">

            <div>
              <h2>500+</h2>
              <p>Restaurants</p>
            </div>

            <div>
              <h2>50K+</h2>
              <p>Customers</p>
            </div>

            <div>
              <h2>4.9★</h2>
              <p>Ratings</p>
            </div>

          </div>

        </div>

        {/* Right Image */}
        <div className="hero-image">
          <img src={heroImage} alt="Food Delivery" />
        </div>

      </div>
    </section>
  );
};

export default Hero;