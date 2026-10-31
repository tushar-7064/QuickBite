
import { useState } from "react";
import { FaCloudUploadAlt, FaSave } from "react-icons/fa";

import "./AddFood.css";

const AddFood = () => {

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    preparationTime: "",
    available: true,
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Food Data:", formData);
    console.log("Food Image:", image);

    alert("Food item added successfully!");

    setFormData({
      name: "",
      category: "",
      price: "",
      description: "",
      preparationTime: "",
      available: true,
    });

    setImage(null);
  };


  return (
    <div className="add-food-page">

      <div className="add-food-header">
        <h1>Add New Food</h1>

        <p>
          Add a new food item to your restaurant menu.
        </p>
      </div>


      <form
        className="add-food-form"
        onSubmit={handleSubmit}
      >

        {/* Basic Information */}

        <div className="food-form-card">

          <h2>Food Information</h2>

          <div className="food-form-grid">

            <div className="food-form-group">

              <label>Food Name</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Example: Chicken Biryani"
                required
              />

            </div>


            <div className="food-form-group">

              <label>Category</label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Category
                </option>

                <option value="Pizza">
                  Pizza
                </option>

                <option value="Burger">
                  Burger
                </option>

                <option value="Biryani">
                  Biryani
                </option>

                <option value="Chinese">
                  Chinese
                </option>

                <option value="South Indian">
                  South Indian
                </option>

                <option value="Dessert">
                  Dessert
                </option>

                <option value="Beverages">
                  Beverages
                </option>
              </select>

            </div>


            <div className="food-form-group">

              <label>Price (₹)</label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="299"
                min="1"
                required
              />

            </div>


            <div className="food-form-group">

              <label>Preparation Time</label>

              <input
                type="text"
                name="preparationTime"
                value={formData.preparationTime}
                onChange={handleChange}
                placeholder="20-30 minutes"
                required
              />

            </div>


            <div className="food-form-group full-width">

              <label>Description</label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your food item..."
                rows="5"
                required
              />

            </div>

          </div>

        </div>


        {/* Image */}

        <div className="food-form-card">

          <h2>Food Image</h2>

          <label className="food-upload">

            <FaCloudUploadAlt />

            <span>
              {image
                ? image.name
                : "Click to upload food image"}
            </span>

            <small>
              PNG, JPG or WEBP
            </small>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setImage(e.target.files[0])
              }
            />

          </label>

        </div>


        {/* Availability */}

        <div className="food-form-card">

          <div className="food-availability">

            <div>
              <h3>Food Availability</h3>

              <p>
                Make this item available for
                customers.
              </p>
            </div>

            <label className="switch">

              <input
                type="checkbox"
                checked={formData.available}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    available: e.target.checked,
                  })
                }
              />

              <span></span>

            </label>

          </div>

        </div>


        {/* Submit */}

        <div className="add-food-actions">

          <button
            type="button"
            className="food-cancel-btn"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="food-save-btn"
          >
            <FaSave />
            Save Food
          </button>

        </div>

      </form>

    </div>
  );
};

export default AddFood;

