import "../App.css";

const Card = ({ image, title, desc, price, discount }) => {
  const finalPrice = price - (price * discount) / 100;

  return (
    <div className="card">
      <div className="card-image">
        <img src={image} alt={title} />
        {discount > 0 && <span className="badge">-{discount}%</span>}
      </div>

      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{desc}</p>

        <div className="card-price">
          {discount > 0 && <span className="old-price">${price}</span>}
          <span className="new-price">${finalPrice.toFixed(2)}</span>
        </div>

        <button className="card-btn">Add to Cart</button>
      </div>
    </div>
  );
};

export default Card;