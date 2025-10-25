// src/App.jsx
import React from 'react';
import ProfileWidget from './components/ProfileWidget';
import GalleryWidget from './components/GalleryWidget';

function App() {
  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        {/* Instruction 4 & 5: Keep left half empty on laptop, but not mobile.
          'd-none' = hidden by default
          'd-lg-block' = display: block on large screens (laptops) and up.
        */}
        <div className="col-lg-6 d-none d-lg-block">
          {/* This is the empty left side */}
        </div>

        {/* Instruction 5: Focus on the two widgets on the right.
          'col-12' = full width on mobile
          'col-lg-6' = half width on large screens
          'p-4' = padding
        */}
        <div className="col-12 col-lg-6 p-4">
          <ProfileWidget />
          <hr class='style'></hr>
          <GalleryWidget />
          <hr></hr>
        </div>
      </div>
    </div>
  );
}

export default App;