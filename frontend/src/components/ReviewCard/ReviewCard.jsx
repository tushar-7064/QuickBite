import "./ReviewCard.css";
import { FaStar } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  return (
    <div className="review-card">

      <img
        src={review.image}
        alt={review.name}
        className="review-avatar"
      />

      <h3>{review.name}</h3>

      <div className="review-stars">
        {[...Array(5)].map((_, index) => (
          <FaStar
            key={index}
            color={index < review.rating ? "#FFC107" : "#ddd"}
          />
        ))}
      </div>

      <p>{review.comment}</p>

    </div>
  );
};

export default ReviewCard;