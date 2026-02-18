const reviews = [
  {
    id: 1,
    title: '2024 Toyota Corolla Cross — Is It Worth the Hype?',
    excerpt: 'We take an in-depth look at the all-new Toyota Corolla Cross, exploring its features, performance, and value for money in the Pakistani market.',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=220&fit=crop',
    author: 'Ali Hassan',
    date: 'Feb 5, 2026',
    category: 'Review',
  },
  {
    id: 2,
    title: 'Top 5 Most Fuel-Efficient Cars in Pakistan 2026',
    excerpt: 'With rising fuel prices, we list the top 5 most fuel-efficient cars available in Pakistan that will save you money at the pump.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=220&fit=crop',
    author: 'Sarah Khan',
    date: 'Feb 3, 2026',
    category: 'Guide',
  },
  {
    id: 3,
    title: 'KIA EV6 Launch in Pakistan — Everything You Need to Know',
    excerpt: 'KIA is set to launch the EV6 in Pakistan. Here\'s everything you need to know about pricing, specs, and availability.',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&h=220&fit=crop',
    author: 'Ahmed Raza',
    date: 'Jan 29, 2026',
    category: 'News',
  },
];

const LatestReviews = () => {
  return (
    <section className="latest-reviews" id="blog">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Latest from Our Blog</h2>
          <p className="section-subtitle">
            Stay updated with automotive news, reviews, and buying guides
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.id}>
              <div className="review-image">
                <img src={review.image} alt={review.title} loading="lazy" />
                <span className="review-category">{review.category}</span>
              </div>
              <div className="review-content">
                <h3 className="review-title">{review.title}</h3>
                <p className="review-excerpt">{review.excerpt}</p>
                <div className="review-meta">
                  <span className="review-author">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                    {review.author}
                  </span>
                  <span className="review-date">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {review.date}
                  </span>
                </div>
                <a href="#" className="review-link">Read More →</a>
              </div>
            </article>
          ))}
        </div>

        <div className="section-cta">
          <button className="btn btn-primary btn-lg">View All Articles →</button>
        </div>
      </div>
    </section>
  );
};

export default LatestReviews;

