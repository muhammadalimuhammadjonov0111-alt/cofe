import React from 'react';
import './gallery.css';

import img1 from '../../assets/Imae.png';
import img2 from '../../assets/Image (3).png';
import img3 from '../../assets/Image (4).png';
import img4 from '../../assets/Image (5).png';
import img5 from '../../assets/Image (6).png';
import img6 from '../../assets/Image (7).png';

export function Gallery() {
  return (
    <section className="gallery-section">
      <div className="gallery-header">
        <h2>Our Gallery</h2>
        <p>
          The coffee shop name generator is a great tool for those that are
          deliberating what to call their new coffee.
        </p>
      </div>

      <div className="coffee-grid">
        <div className="grid-item img-1">
          <img src={img1} alt="Coffee splash in white mug" />
        </div>

        <div className="grid-item img-2">
          <img src={img2} alt="Heart latte art top view" />
        </div>

        <div className="grid-item img-3">
          <img src={img3} alt="Hot black coffee cup" />
        </div>

        <div className="grid-item img-4">
          <img src={img4} alt="Cappuccino heart foam" />
        </div>

        <div className="grid-item img-5">
          <img src={img5} alt="Milk pouring into iced coffee" />
        </div>

        <div className="grid-item img-6">
          <img src={img6} alt="Espresso splash in white cup" />
        </div>
      </div>
    </section>
  );
}

export default Gallery;
