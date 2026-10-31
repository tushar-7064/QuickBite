import "./OfferCard.css";

const OfferCard = ({ offer }) => {
  return (
    <div
      className="offer-card"
      style={{
        backgroundImage: `url(${offer.image})`,
      }}
    >
      <div className="offer-overlay">

        <span className="offer-tag">
          {offer.tag}
        </span>

        <h2>{offer.title}</h2>

        <p>{offer.description}</p>

        <button>
          Order Now
        </button>

      </div>
    </div>
  );
};

export default OfferCard;