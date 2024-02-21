// components/Sidebar.js

import React from 'react';

const Sidebar = ({ setSelectedComponent }) => {
  const handleComponentClick = (component) => {
    setSelectedComponent(component);
  };

  return (
    <div style={{ width: '200px', backgroundColor: '#f0f0f0' }}>
      <ul>
        <li onClick={() => handleComponentClick('Component1')}>Component 1</li>
        <li onClick={() => handleComponentClick('Component2')}>Component 2</li>
        <li onClick={() => handleComponentClick('Component3')}>Component 3</li>
      </ul>
    </div>
  );
};

export default Sidebar;
