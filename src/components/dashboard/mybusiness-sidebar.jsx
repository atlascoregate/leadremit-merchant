// components/SidebarComponent2.js

import React from 'react';

const SidebarComponent2 = ({ setSelectedComponent }) => {
  const handleClick = () => {
    setSelectedComponent('Component2'); // Change this to the desired component
  };

  return (
    <div>
      <h2>Sidebar Component 2</h2>
      <button onClick={handleClick}>Select Component 2</button>
    </div>
  );
};

export default SidebarComponent2;
