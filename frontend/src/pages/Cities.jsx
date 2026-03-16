const cities = [
  {
    name: 'Lahore',
    copy: 'Heritage embroidery meets modern cuts for day-to-night looks.',
  },
  {
    name: 'Karachi',
    copy: 'Coastal energy with crisp tailoring and breathable textures.',
  },
  {
    name: 'Islamabad',
    copy: 'Clean silhouettes, understated luxury, and polished palettes.',
  },
  {
    name: 'Multan',
    copy: 'Artisan craft, intricate patterns, and refined textures.',
  },
  {
    name: 'Peshawar',
    copy: 'Bold detailing with classic comfort for every season.',
  },
  {
    name: 'Quetta',
    copy: 'Minimalist lines with statement accessories and smart layering.',
  },
  {
    name: 'Faisalabad',
    copy: 'Fabric-first essentials crafted for daily elegance.',
  },
]

function Cities() {
  return (
    <section className="page">
      <div className="page-head">
        <div>
          <h1>City edits</h1>
          <p>Collections inspired by Pakistan's most stylish cities.</p>
        </div>
      </div>
      <div className="city-grid">
        {cities.map((city) => (
          <article className="city-card" key={city.name}>
            <div className="city-pill">{city.name}</div>
            <p>{city.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Cities
