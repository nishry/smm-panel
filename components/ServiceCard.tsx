type ServiceCardProps = {
  title: string;
  description: string;
  image: string;
  price: string;
};

export default function ServiceCard({
  title,
  description,
  image,
  price,
}: ServiceCardProps) {
  return (
    <div className="service-card">

      <div className="service-top">
        <img 
          src={image} 
          alt={title} 
        />

        <h3>{title}</h3>
      </div>


      <div className="service-rating">
        <span className="star filled">★</span>
        <span className="star filled">★</span>
        <span className="star filled">★</span>
        <span className="star filled">★</span>
        <span className="star empty">★</span>

        <span className="rating-number">(2725)</span>
      </div>


      <div className="service-price">
        {price}
      </div>


      <div className="service-description">
        {description}
      </div>


      <button className="buy-btn">
        Buy Now
      </button>

    </div>
  );
}
