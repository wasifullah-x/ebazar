import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const steps = [
  {
    title: 'Curate',
    copy: 'Browse capsule drops and save pieces you love into a shared cart.',
  },
  {
    title: 'Confirm',
    copy: 'Checkout in two taps with protected JWT sessions and instant receipts.',
  },
  {
    title: 'Deliver',
    copy: 'Real time tracking and premium packaging, shipped worldwide.',
  },
]

const testimonials = [
  {
    name: 'Nora Ellis',
    role: 'Product Designer',
    quote:
      'The flow feels premium. I can build a full look in minutes and the cart experience is flawless.',
  },
  {
    name: 'Jai Mendoza',
    role: 'Founder, Studio 12',
    quote:
      'Inventory updates are instant and the admin tools keep our small team fast.',
  },
  {
    name: 'Ari Chen',
    role: 'Creative Director',
    quote:
      'Elegant UI, smooth animations, and the checkout feels like a luxury brand.',
  },
]

const cityHighlights = [
  {
    name: 'Lahore',
    copy: 'Heritage-inspired edits with modern tailoring.',
  },
  {
    name: 'Karachi',
    copy: 'Coastal luxe in breathable fabrics and bold cuts.',
  },
  {
    name: 'Islamabad',
    copy: 'Refined silhouettes with understated elegance.',
  },
  {
    name: 'Multan',
    copy: 'Artisan craft and intricate textures.',
  },
  {
    name: 'Peshawar',
    copy: 'Heritage textures with contemporary polish.',
  },
  {
    name: 'Quetta',
    copy: 'Clean lines and statement details for every season.',
  },
]

const formatPrice = (value) => `PKR ${Number(value).toFixed(0)}`

function Home({ categories, products, addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]?.slug || '')

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) {
      return products
    }
    return products.filter((product) => product.category?.slug === selectedCategory)
  }, [products, selectedCategory])

  return (
    <>
      <section className="hero" id="shop">
        <div className="hero-copy">
          <p className="eyebrow">New season drop</p>
          <h1>Modern Pakistani fashion, curated for today.</h1>
          <p className="lead">
            Atlas Market blends heritage craft with contemporary styling. Explore
            elevated ready-to-wear, curated by category and delivered with premium
            service.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn primary">
              Shop the drop
            </Link>
            <Link to="/cities" className="btn ghost">
              Explore cities
            </Link>
          </div>
          <div className="hero-metrics">
            <div>
              <p className="metric">2k+</p>
              <span>Products synced</span>
            </div>
            <div>
              <p className="metric">12h</p>
              <span>Average delivery</span>
            </div>
            <div>
              <p className="metric">4.9</p>
              <span>Customer rating</span>
            </div>
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-card">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80"
              alt="Model wearing festive ready-to-wear"
            />
            <div className="hero-card-body">
              <div>
                <p className="card-title">Noor Festive Edit</p>
                <span>Limited capsule</span>
              </div>
              <button className="btn subtle">Add</button>
            </div>
          </div>
          <div className="floating-card">
            <p className="chip">Live order</p>
            <h3>Order #8214</h3>
            <p>Shipped to Lahore, PK</p>
            <div className="progress">
              <span></span>
            </div>
          </div>
          <div className="glow"></div>
        </div>
      </section>

      <section className="sale" id="sale">
        <div>
          <p className="eyebrow">Festive sale</p>
          <h2>Up to 30% off ready-to-wear edits.</h2>
          <p>
            Celebrate the season with embroidered separates, luxe basics, and
            signature silhouettes curated for modern Pakistani fashion.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn primary">
              Shop festive sale
            </Link>
            <Link to="/shop" className="btn ghost">
              View bundles
            </Link>
          </div>
        </div>
        <div className="sale-cards">
          <div className="sale-card">
            <p className="chip">Limited drop</p>
            <h3>Festive Kurta Set</h3>
            <span>Now PKR 9,200</span>
          </div>
          <div className="sale-card">
            <p className="chip">Best seller</p>
            <h3>Embroidered Shawl</h3>
            <span>Now PKR 6,400</span>
          </div>
        </div>
      </section>

      <section className="logos" aria-label="Featured in">
        <span>Featured in</span>
        <div className="logo-row">
          <p>Vogue Lab</p>
          <p>Studio Nine</p>
          <p>Modernist</p>
          <p>Retail Week</p>
          <p>Design Daily</p>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="section-head">
          <h2>Shop by category</h2>
          <p>Explore tailored drops with locally inspired craftsmanship.</p>
        </div>
        <div className="category-tabs">
          {categories.map((category) => (
            <button
              key={category.slug}
              className={
                selectedCategory === category.slug
                  ? 'category-pill active'
                  : 'category-pill'
              }
              onClick={() => setSelectedCategory(category.slug)}
            >
              {category.name}
            </button>
          ))}
        </div>
        <div className="card-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.slug}>
              <img src={category.image} alt={category.name} />
              <div>
                <h3>{category.name}</h3>
                <p>{category.items}</p>
                <Link to={`/category/${category.slug}`} className="text-link">
                  View category
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="story">
        <div className="section-head">
          <h2>Category spotlight</h2>
          <p>
            Selected pieces from{' '}
            {categories.find((cat) => cat.slug === selectedCategory)?.name || 'our collection'}.
          </p>
        </div>
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <img src={product.image_url} alt={product.name} />
              <div className="product-body">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
                <div className="product-actions">
                  <span className="price">{formatPrice(product.price)}</span>
                  <button className="btn subtle" onClick={() => addToCart(product.id)}>
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section steps">
        <div className="section-head">
          <h2>Checkout flow, simplified</h2>
          <p>From discovery to doorstep in a single, elegant experience.</p>
        </div>
        <div className="step-grid">
          {steps.map((step, index) => (
            <article className="step" key={step.title}>
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section testimonials">
        <div className="section-head">
          <h2>Trusted by modern retailers</h2>
          <p>Design-forward teams shipping faster with Atlas Market.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article className="testimonial" key={item.name}>
              <p>"{item.quote}"</p>
              <div>
                <h3>{item.name}</h3>
                <span>{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section cities" id="cities">
        <div className="section-head">
          <h2>City inspired drops</h2>
          <p>Collections crafted with the style energy of Pakistan's top cities.</p>
        </div>
        <div className="city-grid">
          {cityHighlights.map((city) => (
            <article className="city-card" key={city.name}>
              <div className="city-pill">{city.name}</div>
              <p>{city.copy}</p>
            </article>
          ))}
        </div>
        <Link to="/cities" className="btn ghost">
          Explore all cities
        </Link>
      </section>

      <section className="newsletter">
        <div>
          <h2>Get the weekly edit.</h2>
          <p>Style drops, inventory updates, and early access perks.</p>
        </div>
        <form className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button className="btn primary" type="button">
            Join now
          </button>
        </form>
      </section>
    </>
  )
}

export default Home
