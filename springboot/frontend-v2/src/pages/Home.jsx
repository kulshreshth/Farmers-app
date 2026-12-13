import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  ShoppingBag,
  UserRound,
  Menu,
  Truck,
  ShieldCheck,
  Sprout,
  MapPin,
} from "lucide-react";
import { getCatalogProducts, getCatalogProductImageUrl } from "../services/api";
import "./Home.css";

const slides = [
  {
    eyebrow: "FRESHNESS YOU CAN TRUST",
    title: "Fresh from the farm,\nstraight to your home.",
    description: "Discover seasonal fruits and vegetables grown with care by farmers near you.",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1800&q=90",
    button: "Explore fresh produce",
    target: "#categories",
  },
  {
    eyebrow: "SUPPORT LOCAL FARMERS",
    title: "Know your farmer.\nLove your food.",
    description: "Build a closer connection with the people who grow the food on your table.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=90",
    button: "Meet our farmers",
    target: "#farmers",
  },
  {
    eyebrow: "GOOD FOOD, GOOD CHOICES",
    title: "A healthier basket\nstarts at the farm.",
    description: "Shop a colourful range of fresh produce and make every meal count.",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1800&q=90",
    button: "Discover the collection",
    target: "#products",
  },
];

const categories = [
  { name: "Fresh fruits", detail: "Naturally sweet picks", image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=85" },
  { name: "Vegetables", detail: "Fresh from the fields", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=85" },
  { name: "Leafy greens", detail: "A fresh start", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=85" },
  { name: "Grains & pulses", detail: "Everyday essentials", image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=700&q=85" },
];

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [catalogProducts, setCatalogProducts] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState("");

  useEffect(() => {
    let isCurrent = true;
    getCatalogProducts()
      .then((items) => {
        if (isCurrent) setCatalogProducts(items);
      })
      .catch((error) => {
        if (isCurrent) setCatalogError(error.message || "Marketplace products are unavailable right now.");
      })
      .finally(() => {
        if (isCurrent) setCatalogLoading(false);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const goToSlide = (direction) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const visibleProducts = catalogProducts.filter((product) => {
    const searchable = [
      product.name,
      product.description,
      product.category,
      product.productType,
      product.sellerCity,
      product.sellerState,
    ].filter(Boolean).join(" ").toLowerCase();
    return searchable.includes(normalizedSearch);
  });

  const slide = slides[activeSlide];

  return (
    <main className="fc-site">
      <div className="fc-announcement">Fresh harvest, fair prices, stronger communities.</div>

      <header className="fc-header">
        <div className="fc-header-inner">
          <button className="fc-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <Menu size={21} /> <span>Menu</span>
          </button>

          <form className="fc-search" onSubmit={(event) => { event.preventDefault(); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }}>
            <Search size={19} />
            <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search fruits, vegetables..." aria-label="Search products" />
          </form>

          <Link to="/" className="fc-brand" aria-label="HarvNest home">
            <span className="fc-brand-mark"><Sprout size={27} strokeWidth={1.9} /></span>
            <span>Harv<span>Nest</span></span>
          </Link>

          <nav className="fc-header-actions">
            <Link to="/login" className="fc-icon-link" aria-label="Login"><UserRound size={22} /><span>Login</span></Link>
            <a href="#products" className="fc-icon-link" aria-label="Shop products"><ShoppingBag size={22} /><span>Shop</span></a>
          </nav>
        </div>
        {menuOpen && (
          <div className="fc-menu-panel">
            <a href="#categories" onClick={() => setMenuOpen(false)}>Shop by category</a>
            <a href="#products" onClick={() => setMenuOpen(false)}>Explore products</a>
            <a href="#farmers" onClick={() => setMenuOpen(false)}>Our farmers</a>
            <Link to="/register" onClick={() => setMenuOpen(false)}>Join as a farmer</Link>
            <Link to="/registration-status" onClick={() => setMenuOpen(false)}>Registration status</Link>
          </div>
        )}
      </header>

      <section className="fc-hero" aria-label="Featured seasonal produce">
        <div className="fc-hero-image" style={{ backgroundImage: `url('${slide.image}')` }} key={activeSlide} />
        <div className="fc-hero-shade" />
        <div className="fc-hero-content" key={`content-${activeSlide}`}>
          <span className="fc-eyebrow">{slide.eyebrow}</span>
          <h1>{slide.title.split("\n").map((line, index) => <span key={index}>{line}<br /></span>)}</h1>
          <p>{slide.description}</p>
          <a className="fc-primary-button" href={slide.target}>{slide.button}<ArrowRight size={18} /></a>
        </div>
        <div className="fc-slider-controls">
          <button onClick={() => goToSlide(-1)} aria-label="Previous slide"><ChevronLeft size={20} /></button>
          <button onClick={() => goToSlide(1)} aria-label="Next slide"><ChevronRight size={20} /></button>
        </div>
        <div className="fc-slider-dots">
          {slides.map((item, index) => <button key={item.eyebrow} className={index === activeSlide ? "active" : ""} onClick={() => setActiveSlide(index)} aria-label={`Go to slide ${index + 1}`} />)}
        </div>
      </section>

      <section className="fc-benefits" aria-label="HarvNest benefits">
        <div><span className="fc-benefit-icon"><Sprout /></span><span><strong>Grown with care</strong><small>From local farms</small></span></div>
        <div><span className="fc-benefit-icon"><ShieldCheck /></span><span><strong>Trusted farmers</strong><small>Know where it comes from</small></span></div>
        <div><span className="fc-benefit-icon"><Truck /></span><span><strong>Convenient ordering</strong><small>Freshness made simple</small></span></div>
      </section>

      <section className="fc-section" id="categories">
        <div className="fc-section-heading"><div><span className="fc-eyebrow fc-eyebrow-green">WHAT ARE YOU LOOKING FOR?</span><h2>Shop by category</h2><p>Explore the goodness grown by our farming community.</p></div><a href="#products" className="fc-text-link">View all products <ArrowRight size={17} /></a></div>
        <div className="fc-category-grid">
          {categories.map((category) => <a className="fc-category-card" href="#products" key={category.name}><img src={category.image} alt={category.name} loading="lazy" /><div><h3>{category.name}</h3><p>{category.detail}</p></div><span className="fc-round-arrow"><ArrowRight size={17} /></span></a>)}
        </div>
      </section>

      <section className="fc-products-section" id="products">
        <div className="fc-section">
          <div className="fc-section-heading"><div><span className="fc-eyebrow fc-eyebrow-green">PICKED FOR YOU</span><h2>Fresh from the farms</h2><p>Explore products currently listed by farmers on HarvNest.</p></div><span className="fc-products-note">Live marketplace · {catalogProducts.length} listing{catalogProducts.length === 1 ? "" : "s"}</span></div>
          {catalogLoading ? (
            <div className="fc-catalog-state" role="status"><span className="fc-loading-dot" /> Loading fresh listings from the marketplace…</div>
          ) : catalogError ? (
            <div className="fc-catalog-state fc-catalog-error"><strong>We couldn't load the marketplace.</strong><span>{catalogError}</span><small>Make sure the Spring Boot backend is running, then refresh this page.</small></div>
          ) : visibleProducts.length === 0 ? (
            <div className="fc-catalog-state"><strong>{catalogProducts.length === 0 ? "No products listed yet" : "No matching products found"}</strong><span>{catalogProducts.length === 0 ? "When farmers publish products, they will appear here automatically." : "Try another product name, category or location."}</span></div>
          ) : (
            <div className="fc-product-grid">
              {visibleProducts.slice(0, 8).map((product) => {
                const imageUrl = getCatalogProductImageUrl(product);
                const hasPrice = product.price !== null && product.price !== undefined && product.price !== "";
                const price = Number(product.price);
                const quantity = Number(product.quantity);
                const location = [product.sellerCity, product.sellerState].filter(Boolean).join(", ");
                return (
                  <article className="fc-product-card" key={product.productId}>
                    <div className="fc-product-image">
                      {imageUrl ? <img src={imageUrl} alt={product.name} loading="lazy" /> : <div className="fc-product-image-placeholder"><Sprout size={34} /><span>Farm fresh</span></div>}
                      <span>{Number.isFinite(quantity) && quantity > 0 ? "Available" : "Check availability"}</span>
                    </div>
                    <div className="fc-product-info">
                      <small>{product.productType || product.category || "Farm produce"}</small>
                      <h3>{product.name}</h3>
                      <div className="fc-product-bottom">
                        <strong>{hasPrice && Number.isFinite(price) ? `₹${price.toLocaleString("en-IN")} / ${product.unit || "unit"}` : "Price on request"}</strong>
                        <span>{location || "Local farmer"}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="fc-farmer-feature" id="farmers">
        <div className="fc-farmer-photo" />
        <div className="fc-farmer-copy"><span className="fc-eyebrow fc-eyebrow-green">GROW WITH US</span><h2>Every farmer has a story. Help it reach more homes.</h2><p>HarvNest brings farmers and customers closer. Create your farmer profile and showcase the produce you grow.</p><Link to="/register" className="fc-primary-button">Register as a farmer <ArrowRight size={18} /></Link></div>
      </section>

      <section className="fc-how-it-works">
        <div className="fc-section-heading centered"><div><span className="fc-eyebrow fc-eyebrow-green">SIMPLE & DIRECT</span><h2>Good food in three simple steps</h2><p>A better connection between the farm and your family.</p></div></div>
        <div className="fc-steps-grid"><div><span>01</span><MapPin /><h3>Discover</h3><p>Explore fresh produce and the farmers behind it.</p></div><div><span>02</span><ShoppingBag /><h3>Choose</h3><p>Select the products that are right for your home.</p></div><div><span>03</span><Truck /><h3>Order</h3><p>Place your order through the customer experience.</p></div></div>
      </section>

      <footer className="fc-footer"><div className="fc-footer-main"><div className="fc-footer-brand"><Link to="/" className="fc-brand"><span className="fc-brand-mark"><Sprout size={26} strokeWidth={1.9} /></span><span>Harv<span>Nest</span></span></Link><p>Bringing farmers and customers closer, one harvest at a time.</p></div><div><h4>Explore</h4><a href="#categories">Categories</a><a href="#products">Fresh produce</a><a href="#farmers">Our farmers</a></div><div><h4>For farmers</h4><Link to="/register">Register as a farmer</Link><Link to="/registration-status">Check application status</Link><Link to="/login">Login</Link></div><div><h4>Account</h4><Link to="/signup">Create an account</Link><Link to="/login">Login</Link></div></div><div className="fc-footer-bottom"><span>© {new Date().getFullYear()} HarvNest. All rights reserved.</span><span>Grown with care. Shared with trust.</span></div></footer>
    </main>
  );
}

export default Home;
