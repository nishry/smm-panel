import ServiceCard from "./ServiceCard";
export default function Services() {
  const services = [
    {
      title: "Twitter",
      description: "(500 to 5,000 followers, likes, and retweets).",
      image: "/images/twi.png",
      price: "$189.95 per month",
    },
    {
      title: "Instagram",
      description: "10,000 real Instagram followers and real engagement.",
      image: "/images/ins.png",
      price: "$149.95 per month",
    },
    {
      title: "Facebook",
      description: "(1,000 to 10,000 real Facebook followers, likes, and video views)",
      image: "/images/fb.png",
      price: "$139.95 per month",
    },
    {
      title: "Youtube",
      description: "220+ real YouTube subscribers, video views, likes and shares.",
      image: "/images/yt.png",
      price: "$189.95 per month",
    },
    {
      title: "Magazine Placement",
      description: "(Full Page, Q&A Interview, Photo Shoot)",
      image: "/images/mz.png",
      price: "$250.00 per month",
    },
  ];

  return (
    <section className="services">

       <div className="services-header">
        <h2>
  Promotion Services for 
  <br />
 Every Stage of Your Growth
</h2>


        <p>
          Supporting artists, creators, business, and brands with
          professional promotion across social media, music, <br /> radio, digital publications,
          and marketing channels.
        </p>
      </div>
      <div className="services-slider">

        {services.map((service) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
            image={service.image}
            price={service.price}
          />
        ))}

      </div>
    </section>
  );
}
