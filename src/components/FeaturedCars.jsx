const featuredCars = [
  {
    id: 1,
    name: 'Toyota Corolla GLi',
    year: 2023,
    price: 'PKR 52.5 Lakh',
    mileage: '15,000 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    city: 'Lahore',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=260&fit=crop',
    featured: true,
  },
  {
    id: 2,
    name: 'Honda Civic Turbo',
    year: 2024,
    price: 'PKR 82.0 Lakh',
    mileage: '5,200 km',
    fuel: 'Petrol',
    transmission: 'CVT',
    city: 'Islamabad',
    image: 'https://images.unsplash.com/photo-1606611013016-969c19ba27b5?w=400&h=260&fit=crop',
    featured: true,
  },
  {
    id: 3,
    name: 'Suzuki Alto VXR',
    year: 2024,
    price: 'PKR 22.8 Lakh',
    mileage: '8,000 km',
    fuel: 'Petrol',
    transmission: 'Manual',
    city: 'Karachi',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&h=260&fit=crop',
    featured: false,
  },
  {
    id: 4,
    name: 'KIA Sportage Alpha',
    year: 2024,
    price: 'PKR 78.5 Lakh',
    mileage: '12,000 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    city: 'Rawalpindi',
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400&h=260&fit=crop',
    featured: false,
  },
  {
    id: 5,
    name: 'Hyundai Tucson GLS',
    year: 2023,
    price: 'PKR 85.0 Lakh',
    mileage: '20,000 km',
    fuel: 'Petrol',
    transmission: 'Automatic',
    city: 'Lahore',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&h=260&fit=crop',
    featured: true,
  },
  {
    id: 6,
    name: 'Toyota Yaris Ativ',
    year: 2024,
    price: 'PKR 45.9 Lakh',
    mileage: '3,500 km',
    fuel: 'Petrol',
    transmission: 'CVT',
    city: 'Multan',
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400&h=260&fit=crop',
    featured: false,
  },
];

const FeaturedCars = () => {
  return (
    <section className="featured-cars" id="new-cars">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Featured Cars</h2>
          <p className="section-subtitle">
            Hand-picked vehicles from trusted sellers across Pakistan
          </p>
        </div>

        <div className="cars-grid">
          {featuredCars.map((car) => (
            <div className="car-card" key={car.id}>
              {car.featured && <span className="featured-badge">Featured</span>}
              <div className="car-image">
                <img src={car.image} alt={car.name} loading="lazy" />
              </div>
              <div className="car-info">
                <div className="car-header">
                  <h3 className="car-name">{car.name}</h3>
                  <span className="car-year">{car.year}</span>
                </div>
                <p className="car-price">{car.price}</p>
                <div className="car-specs">
                  <span className="spec">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                      <path d="m9 12 2 2 4-4"/>
                    </svg>
                    {car.mileage}
                  </span>
                  <span className="spec">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                    </svg>
                    {car.fuel}
                  </span>
                  <span className="spec">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                      <path d="M16 3v4M8 3v4"/>
                    </svg>
                    {car.transmission}
                  </span>
                </div>
                <div className="car-footer">
                  <span className="car-city">📍 {car.city}</span>
                  <button className="btn btn-sm">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="section-cta">
          <button className="btn btn-primary btn-lg">View All Cars →</button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;

