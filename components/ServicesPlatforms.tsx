export default function ServicesPlatforms() {

  const platforms = [
    { name: "Facebook", image: "/images/1.png" },
    { name: "Instagram", image: "/images/2.png" },
    { name: "X (Twitter)", image: "/images/3.png" },
    { name: "YouTube", image: "/images/4.png" },
    { name: "TikTok", image: "/images/5.png" },
    { name: "LinkedIn", image: "/images/6.png" },

    { name: "Telegram", image: "/images/7.png" },
    { name: "Discord", image: "/images/8.png" },
    { name: "Spotify", image: "/images/9.png" },
    { name: "Sound Cloud", image: "/images/10.png" },
    { name: "SnapChat", image: "/images/11.png" },
    { name: "Website Traffic", image: "/images/12.png" },
  ];


  return (
    <section className="platform-section">

      <div className="platform-header">

        <div className="platform-label">
          <img 
            src="/images/icon2.png"
            alt="Services"
          />

          <span>
            Our Services
          </span>
        </div>


        <h2>
          Powerful SMM Services for Fast Growth
        </h2>


        <p>
          Boost your online presence with our complete range of social media
          marketing services designed to grow engagement and reach.
        </p>

      </div>


      <div className="platform-grid">

        {platforms.map((platform) => (
          <button 
            className="platform-btn"
            key={platform.name}
          >

            <img
              src={platform.image}
              alt={platform.name}
            />

            <span>
              {platform.name}
            </span>

          </button>
        ))}

      </div>


    </section>
  );
}
