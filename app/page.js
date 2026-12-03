
const categories = [
  {
    name: "T-SHIRTS",
    description: "Everyday comfort. Premium style.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900",
  },
  {
    name: "SHIRTS",
    description: "Smart looks for every occasion.",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900",
  },
  {
    name: "NEW ARRIVALS",
    description: "Discover your next favourite look.",
    image:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=900",
  },
];

export default function Home() {
  return (
    <main style={{ background: "#fff", color: "#171717" }}>
      <nav
        style={{
          background: "#111",
          color: "white",
          padding: "22px 6%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        <div style={{ fontSize: "25px", fontWeight: 800, letterSpacing: "3px" }}>
          2S COLLECTIONS
        </div>
        <div style={{ display: "flex", gap: "22px", fontSize: "14px" }}>
          <a href="#home">Home</a>
          <a href="#categories">Collections</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <section
        id="home"
        style={{
          background: "#e9e3d9",
          padding: "100px 8%",
          minHeight: "430px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div style={{ maxWidth: "600px" }}>
          <p style={{ letterSpacing: "4px", fontSize: "13px" }}>
            THE NEW MEN'S COLLECTION
          </p>
          <h1
            style={{
              fontSize: "clamp(42px, 7vw, 76px)",
              lineHeight: 1.05,
              margin: "22px 0",
              fontWeight: 800,
            }}
          >
            STYLE THAT DEFINES YOU.
          </h1>
          <p style={{ fontSize: "16px", lineHeight: 1.8, color: "#555" }}>
            Discover modern men's fashion made for your everyday lifestyle.
            Look good. Feel confident.
          </p>
          <a
            href="#categories"
            style={{
              display: "inline-block",
              background: "#111",
              color: "white",
              padding: "16px 32px",
              marginTop: "28px",
              fontWeight: 700,
              letterSpacing: "1px",
            }}
          >
            SHOP NOW →
          </a>
        </div>
      </section>

      <section id="categories" style={{ padding: "75px 6%" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <p style={{ letterSpacing: "3px", fontSize: "12px", color: "#888" }}>
            FIND YOUR STYLE
          </p>
          <h2 style={{ fontSize: "32px", marginTop: "12px" }}>
            SHOP BY CATEGORY
          </h2>
        </div>

        <div className="products">
          {categories.map((item) => (
            <a
              href="#products"
              key={item.name}
              className="product-card"
              style={{ color: "#171717", textDecoration: "none" }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "300px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div className="product-info">
                <h3>{item.name}</h3>
                <p style={{ color: "#777", fontSize: "13px", marginTop: "8px" }}>
                  {item.description}
                </p>
                <p style={{ marginTop: "15px", fontWeight: 700 }}>
                  EXPLORE COLLECTION →
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section
        id="products"
        style={{
          background: "#f5f3ef",
          textAlign: "center",
          padding: "65px 20px",
        }}
      >
        <p style={{ letterSpacing: "3px", fontSize: "12px", color: "#888" }}>
          YOUR STYLE, YOUR IDENTITY
        </p>
        <h2 style={{ fontSize: "32px", margin: "15px 0" }}>
          MORE THAN JUST CLOTHING.
        </h2>
        <p style={{ color: "#666", lineHeight: 1.8 }}>
          Quality fashion. Everyday style. Welcome to 2S COLLECTIONS.
        </p>
      </section>

      <section
        id="about"
        style={{
          padding: "50px 20px",
          textAlign: "center",
          background: "#fff",
        }}
      >
        <h2 style={{ fontSize: "24px" }}>WHY 2S COLLECTIONS?</h2>
        <p style={{ color: "#666", marginTop: "15px", lineHeight: 1.9 }}>
          Modern styles | Quality-focused fashion | Everyday comfort
        </p>
      </section>

      <footer
        style={{
          background: "#111",
          color: "white",
          textAlign: "center",
          padding: "38px 20px",
        }}
      >
        <h2 style={{ letterSpacing: "3px" }}>2S COLLECTIONS</h2>
        <p style={{ color: "#bbb", marginTop: "12px" }}>
          Quality Fashion. Everyday Style.
        </p>
        <p style={{ color: "#888", marginTop: "20px", fontSize: "12px" }}>
          © 2026 2S COLLECTIONS. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}
