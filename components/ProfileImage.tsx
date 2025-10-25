import React from 'react';

// Use the local image file. Using `new URL(..., import.meta.url).href` ensures
// Vite resolves the asset correctly and avoids TypeScript import type issues.
const profileSrc = new URL('../20251024_114639.jpg', import.meta.url).href;

const ProfileImage: React.FC = () => {
  return (
    <img
      src={profileSrc}
      alt="Nedi Usman Hussen"
      className="w-full h-full object-cover"
    />
  );
};

export default ProfileImage;
