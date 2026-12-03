export default function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">2S COLLECTIONS</div>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p>WELCOME TO 2S COLLECTIONS</p>
            <h1>STYLE THAT DEFINES YOU.</h1>
            <p>
              Discover quality men's fashion.
              Upgrade your everyday style with us.
            </p>
            <a href="#products" className="hero-btn">
              SHOP NOW
            </a>
          </div>
        </section>

        <section className="section" id="categories">
          <h2 className="section-title">SHOP BY CATEGORY</h2>
          <div className="products">
            <div className="product-card">
              <div className="product-image">MEN'S T-SHIRTS</div>
              <div className="product-info">
                <h3>T-Shirts Collection</h3>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">MEN'S SHIRTS</div>
              <div className="product-info">
                <h3>Shirts Collection</h3>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">NEW ARRIVALS</div>
              <div className="product-info">
                <h3>Latest Collection</h3>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="products">
          <h2 className="section-title">OUR PRODUCTS</h2>
          <p>Our collection is coming soon.</p>
        </section>
      </main>

      <footer className="footer">
        <h3>2S COLLECTIONS</h3>
        <p>Quality Fashion. Everyday Style.</p>
        <p>© 2026 2S COLLECTIONS</p>
      </footer>
    </>
  );
}
