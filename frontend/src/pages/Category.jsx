import { Link, useParams } from 'react-router-dom'

const formatPrice = (value) => `PKR ${Number(value).toFixed(0)}`

function Category({ categories, products, addToCart }) {
  const { slug } = useParams()
  const category = categories.find((item) => item.slug === slug)
  const filtered = products.filter((product) => product.category?.slug === slug)

  return (
    <section className="page">
      <div className="page-head">
        <div>
          <h1>{category?.name || 'Category'}</h1>
          <p>
            {category?.items || 'Curated drops'} with modern Pakistani tailoring and
            elevated craft.
          </p>
        </div>
        <Link to="/shop" className="btn ghost">
          Back to shop
        </Link>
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
          </article>
        ))}
      </div>
    </section>
  )
}

export default Category
