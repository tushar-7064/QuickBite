import React from "react";
import "./BirthdayParty.css";

const BirthdayParty = () => {
  return (
    <div className="birthday-page">

      {/* HERO SECTION */}
      <section className="birthday-hero">
        <div className="birthday-hero-container">

          <div className="birthday-emoji">
            🎂
          </div>

          <h1>Birthday Party</h1>

          <p>
            Celebrate your special day with delicious food,
            beautiful decorations and customized birthday party packages.
          </p>

        </div>
      </section>


      {/* PACKAGES SECTION */}
      <section className="birthday-packages">

        <div className="birthday-container">

          <div className="birthday-section-title">
            <span>QUICKBITE CELEBRATIONS</span>

            <h2>Birthday Party Packages</h2>

            <p>
              Choose the perfect package and make your birthday celebration
              memorable.
            </p>
          </div>


          <div className="birthday-package-grid">

            {/* BASIC PACKAGE */}
            <div className="birthday-package-card">

              <div className="birthday-package-icon">
                🎈
              </div>

              <h3>Basic Package</h3>

              <p>
                Food, decoration and soft drinks for a simple
                and enjoyable birthday celebration.
              </p>

              <div className="birthday-price">
                ₹2,999
              </div>

              <button
                className="birthday-book-btn"
                type="button"
              >
                Book Now
              </button>

            </div>


            {/* PREMIUM PACKAGE */}
            <div className="birthday-package-card">

              <div className="birthday-package-icon">
                🎂
              </div>

              <h3>Premium Package</h3>

              <p>
                Food, decoration, birthday cake and beverages
                for a memorable celebration.
              </p>

              <div className="birthday-price">
                ₹4,999
              </div>

              <button
                className="birthday-book-btn"
                type="button"
              >
                Book Now
              </button>

            </div>


            {/* LUXURY PACKAGE */}
            <div className="birthday-package-card">

              <div className="birthday-package-icon">
                🎉
              </div>

              <h3>Luxury Package</h3>

              <p>
                Premium food, beautiful decoration, cake and
                beverages for a complete party experience.
              </p>

              <div className="birthday-price">
                ₹7,999
              </div>

              <button
                className="birthday-book-btn"
                type="button"
              >
                Book Now
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* BENEFITS SECTION */}
      <section className="birthday-benefits">

        <div className="birthday-container">

          <div className="birthday-section-title">
            <span>WHY QUICKBITE</span>

            <h2>Everything For Your Special Day</h2>
          </div>


          <div className="birthday-benefits-grid">

            <div className="birthday-benefit">

              <div className="birthday-benefit-icon">
                🍕
              </div>

              <h3>Delicious Food</h3>

              <p>
                Fresh and delicious food prepared specially
                for your celebration.
              </p>

            </div>


            <div className="birthday-benefit">

              <div className="birthday-benefit-icon">
                🎈
              </div>

              <h3>Beautiful Decoration</h3>

              <p>
                Beautiful birthday decorations to make
                your celebration special.
              </p>

            </div>


            <div className="birthday-benefit">

              <div className="birthday-benefit-icon">
                🎂
              </div>

              <h3>Birthday Cake</h3>

              <p>
                Delicious birthday cakes for your special
                celebration.
              </p>

            </div>


            <div className="birthday-benefit">

              <div className="birthday-benefit-icon">
                👨‍🍳
              </div>

              <h3>Professional Service</h3>

              <p>
                Our team takes care of everything so you
                can enjoy your special day.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* CTA SECTION */}
      <section className="birthday-cta">

        <h2>Ready To Celebrate?</h2>

        <p>
          Plan your perfect birthday celebration with QuickBite today.
        </p>

        <button
          className="birthday-cta-btn"
          type="button"
        >
          Book Your Party
        </button>

      </section>

    </div>
  );
};

export default BirthdayParty;