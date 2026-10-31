import React from "react";
import "./Catering.css";

const Catering = () => {
  return (
    <div className="catering-page">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="catering-hero">
        <div className="catering-hero-container">

          <div className="catering-emoji">
            🍽️
          </div>

          <h1>Catering Services</h1>

          <p>
            Make your special occasions memorable with delicious food,
            professional service and customized catering packages.
          </p>

        </div>
      </section>


      {/* =====================================================
          CATERING SERVICES
      ===================================================== */}

      <section className="catering-services">

        <div className="catering-container">

          <div className="catering-section-title">

            <span>QUICKBITE CATERING</span>

            <h2>Our Catering Services</h2>

            <p>
              From intimate celebrations to large corporate events,
              we provide delicious food and professional catering services.
            </p>

          </div>


          <div className="catering-service-grid">

            {/* WEDDING */}
            <div className="catering-service-card">

              <div className="catering-service-icon">
                💍
              </div>

              <h3>Wedding Catering</h3>

              <p>
                Complete food and beverage services for weddings,
                receptions and special celebrations.
              </p>

              <button
                className="catering-book-btn"
                type="button"
              >
                Book Catering
              </button>

            </div>


            {/* CORPORATE */}
            <div className="catering-service-card">

              <div className="catering-service-icon">
                💼
              </div>

              <h3>Corporate Catering</h3>

              <p>
                Professional catering services for meetings,
                conferences, office events and corporate gatherings.
              </p>

              <button
                className="catering-book-btn"
                type="button"
              >
                Book Catering
              </button>

            </div>


            {/* PARTY */}
            <div className="catering-service-card">

              <div className="catering-service-icon">
                🎉
              </div>

              <h3>Party Catering</h3>

              <p>
                Customized menus and delicious food for birthdays,
                parties and family celebrations.
              </p>

              <button
                className="catering-book-btn"
                type="button"
              >
                Book Catering
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          WHY QUICKBITE
      ===================================================== */}

      <section className="catering-benefits">

        <div className="catering-container">

          <div className="catering-section-title">

            <span>WHY QUICKBITE</span>

            <h2>Why Choose Our Catering?</h2>

          </div>


          <div className="catering-benefits-grid">

            <div className="catering-benefit">

              <div className="catering-benefit-icon">
                🍕
              </div>

              <h3>Fresh Food</h3>

              <p>
                Fresh ingredients and delicious food prepared
                for your special event.
              </p>

            </div>


            <div className="catering-benefit">

              <div className="catering-benefit-icon">
                👨‍🍳
              </div>

              <h3>Professional Chefs</h3>

              <p>
                Experienced chefs prepare every dish with
                quality and attention to detail.
              </p>

            </div>


            <div className="catering-benefit">

              <div className="catering-benefit-icon">
                🚚
              </div>

              <h3>On-Time Delivery</h3>

              <p>
                Reliable delivery service to make sure your
                food arrives fresh and on time.
              </p>

            </div>


            <div className="catering-benefit">

              <div className="catering-benefit-icon">
                ⭐
              </div>

              <h3>Quality Service</h3>

              <p>
                Professional service designed to make your
                event smooth and memorable.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}

      <section className="catering-process">

        <div className="catering-container">

          <div className="catering-section-title">

            <span>SIMPLE PROCESS</span>

            <h2>How It Works</h2>

            <p>
              Planning your event catering is simple with QuickBite.
            </p>

          </div>


          <div className="catering-process-grid">

            <div className="catering-process-card">

              <div className="catering-process-number">
                1
              </div>

              <h3>Choose Your Service</h3>

              <p>
                Select wedding, corporate or party catering
                according to your event.
              </p>

            </div>


            <div className="catering-process-card">

              <div className="catering-process-number">
                2
              </div>

              <h3>Customize Your Menu</h3>

              <p>
                Choose your favorite dishes and customize
                your menu based on your requirements.
              </p>

            </div>


            <div className="catering-process-card">

              <div className="catering-process-number">
                3
              </div>

              <h3>Enjoy Your Event</h3>

              <p>
                Sit back, relax and enjoy delicious food
                with your guests.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="catering-cta">

        <h2>Planning Your Next Event?</h2>

        <p>
          Let QuickBite take care of the food while you
          enjoy your special occasion.
        </p>

        <button
          className="catering-cta-btn"
          type="button"
        >
          Book Your Catering
        </button>

      </section>

    </div>
  );
};

export default Catering;