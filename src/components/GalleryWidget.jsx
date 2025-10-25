import React, { useState, useRef } from 'react'; // Make sure useState is imported
import galleryImage1 from '../assets/img.png';

// This is the data for the images you already have
const initialImages = [
  { id: 1, src: galleryImage1, alt: "gallery item 1" },
  { id: 2, src: galleryImage1, alt: "gallery item 2" },
  { id: 3, src: galleryImage1, alt: "gallery item 3" },
  { id: 4, src: galleryImage1, alt: "gallery item 4" },
  { id: 5, src: galleryImage1, alt: "gallery item 5" },
  { id: 6, src: galleryImage1, alt: "gallery item 6" },
];

function GalleryWidget() {
  // 1. Convert the 'images' array into a state variable
  const [images, setImages] = useState(initialImages);
  
  const [activeIndex, setActiveIndex] = useState(0); 
  const scrollContainerRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300; 
      if (direction === 'left') {
        scrollContainerRef.current.scrollLeft -= scrollAmount;
      } else {
        scrollContainerRef.current.scrollLeft += scrollAmount;
      }
    }
  };

  // 2. NEW: Function to add a new image
  const handleAddImage = () => {
    // Create a new image object
    const newImage = {
      // Use the current timestamp for a simple unique ID
      id: Date.now(), 
      src: galleryImage1, // We'll just re-use the same imported image for this example
      alt: `gallery item ${images.length + 1}`
    };

    // Add the new image to the end of the existing images array
    setImages([...images, newImage]);
    
    // Optional: Automatically scroll to the end to show the new image
    setTimeout(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollLeft = scrollContainerRef.current.scrollWidth;
      }
    }, 100); // A small delay to let React render the new image
  };

  return (
    <div className="widget-card mt-4">
      {/* --- CARD HEADER --- */}
      <div className="d-flex justify-content-between align-items.center">
        
        {/* Left Side */}
        <div className="d-flex align-items-center">
          <button className="btn btn-icon rounded-circle">
            <i className="bi bi-question-circle-fill"></i>
          </button>
          <button className="btn btn-gallery-label ms-3">
            Gallery
          </button>
          <button className="btn btn-icon rounded-circle ms-2">
            <i className="bi bi-grid-fill"></i>
          </button>
        </div>

        {/* Right Side */}
        <div className="d-flex align-items-center">
          
          {/* 3. UPDATED: Added onClick to this button */}
          <button 
            className="btn btn-add-image rounded-pill px-3"
            onClick={handleAddImage} 
          >
            <i className="bi bi-plus-lg me-2"></i>
            Add Image
          </button>

          <button 
            className="btn btn-arrow ms-2" 
            onClick={() => handleScroll('left')}
          >
            <i className="bi bi-arrow-left"></i>
          </button>

          <button 
            className="btn btn-arrow ms-2" 
            onClick={() => handleScroll('right')}
          >
            <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>

      {/* --- GALLERY BODY --- */}
      <div className="gallery-scroll-container" ref={scrollContainerRef}>
        <div className="row flex-nowrap g-2 mt-3">
          {/* This .map() function will now automatically 
              render any new images added to the state */}
          {images.map((image, index) => (
            <div className="col-lg-4 col-md-5 col-6" key={image.id}>
              <img 
                src={image.src} 
                alt={image.alt} 
                className="img-fluid rounded-5 gallery-image" 
                onClick={() => setActiveIndex(index)} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GalleryWidget;