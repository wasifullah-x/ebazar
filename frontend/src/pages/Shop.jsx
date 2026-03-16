import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const formatPrice = (value) => `PKR ${Number(value).toFixed(0)}`

function Shop({ categories, products, addToCart }) {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = useMemo(() => {
    if (activeCategory === 'all') {
      return products
    }
    return products.filter((product) => product.category?.slug === activeCategory)
  }, [products, activeCategory])

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <h1>Shop all edits</h1>
          <p>Discover modern silhouettes, curated across every category.</p>
        </div>
        <div className="filters">
          <button
            className={activeCategory === 'all' ? 'category-pill active' : 'category-pill'}
            onClick={() => setActiveCategory('all')}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.slug}
              className={
                activeCategory === category.slug
                  ? 'category-pill active'
                  : 'category-pill'
              }
              onClick={() => setActiveCategory(category.slug)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
      <div className="product-grid">
        {filtered.map((product) => (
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
            <Link to={`/category/${product.category?.slug}`} className="text-link">
              {product.category?.name}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Shop
