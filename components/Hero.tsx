export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1 className="hero-title">
          Grow Faster with SMM PANEL Across Every Social Platform
        </h1>

        <p className="text-regular">
          Instagram, TikTok, YouTube, Facebook, X, Spotify, Telegram,
          Discord, Twitch, and more with fast delivery, affordable pricing,
          and reliable SMM services.
        </p>


        <div className="login-grid">

          <div className="login-column">

           <div className="input-group">
  <label>User Name</label>
  <input
    className="username-input"
    placeholder="user name"
  />
</div>


            <button className="signin">
              Sign In
            </button>

          </div>


          <div className="login-column">

           <div className="input-group">
  <label>Password</label>
  <input
    className="password-input"
    type="password"
    placeholder="********"
  />
</div>


            <button className="google">
              Sign Up with Google
            </button>

          </div>

        </div>


        <div className="remember-row">

          <div className="remember-left">
            <div className="remember-circle"></div>
            <span>Remember me</span>
          </div>

          <a className="forgot-password">
            Forgot password?
          </a>

        </div>


        <p className="create">
          Don't have an account?
          <span> Create an Account</span>
        </p>


      </div> {/* hero-content */}



      <div className="hero-image">

        <img
          className="floating-icon"
          src="/images/ins.png"
          alt=""
        />


        <div className="review-card">
          <img
            className="google-review"
            src="/images/google.png"
            alt="Google Reviews"
          />
        </div>


        <img
          className="person-image"
          src="/images/person.png"
          alt="Person"
        />

      </div>


    </section>
  );
}
