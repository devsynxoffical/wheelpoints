const categories = [
  {
    icon: '🚘',
    title: 'Used Cars',
    count: '1,50,000+ Ads',
    description: 'Find the best deals on pre-owned vehicles',
    color: '#e74c3c',
  },
  {
    icon: '✨',
    title: 'New Cars',
    count: '120+ Models',
    description: 'Explore latest cars with prices & specs',
    color: '#3498db',
  },
  {
    icon: '🏍️',
    title: 'Bikes',
    count: '50,000+ Ads',
    description: 'Two-wheelers for every budget',
    color: '#e67e22',
  },
  {
    icon: '🔧',
    title: 'Auto Parts',
    count: '25,000+ Ads',
    description: 'Genuine parts & accessories',
    color: '#2ecc71',
  },
  {
    icon: '🚐',
    title: 'Rent a Car',
    count: '5,000+ Options',
    description: 'Short & long term car rentals',
    color: '#9b59b6',
  },
  {
    icon: '📋',
    title: 'Car Inspection',
    count: 'Certified Reports',
    description: 'Get your car inspected by experts',
    color: '#1abc9c',
  },
];

const Categories = () => {
  return (
    <section className="categories" id="used-cars">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">
            Explore our wide range of automotive services and listings
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((cat, index) => (
            <div className="category-card" key={index}>
              <div className="category-icon" style={{ background: `${cat.color}15` }}>
                <span>{cat.icon}</span>
              </div>
              <h3 className="category-title">{cat.title}</h3>
              <span className="category-count" style={{ color: cat.color }}>{cat.count}</span>
              <p className="category-desc">{cat.description}</p>
              <a href="#" className="category-link" style={{ color: cat.color }}>
                Explore →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;

