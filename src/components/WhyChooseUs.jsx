const features = [
  {
    icon: '🛡️',
    title: 'Verified Listings',
    description: 'Every listing goes through our verification process to ensure authenticity and protect buyers from fraud.',
  },
  {
    icon: '💰',
    title: 'Best Market Prices',
    description: 'Compare prices across the market and get the best deals with our comprehensive price comparison tools.',
  },
  {
    icon: '🔍',
    title: 'Car Inspection',
    description: 'Get detailed inspection reports from our certified experts before making your purchase decision.',
  },
  {
    icon: '📱',
    title: 'Easy to Use',
    description: 'Our user-friendly platform makes it simple to buy, sell, or browse vehicles from anywhere in Pakistan.',
  },
  {
    icon: '🤝',
    title: 'Trusted Community',
    description: 'Join 3 lakh+ satisfied customers who trust WheelPoints for their automotive needs.',
  },
  {
    icon: '📞',
    title: '24/7 Support',
    description: 'Our dedicated customer support team is always ready to help you with any queries or concerns.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Why Choose WheelPoints?</h2>
          <p className="section-subtitle">
            We're committed to making your car buying & selling experience seamless
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

