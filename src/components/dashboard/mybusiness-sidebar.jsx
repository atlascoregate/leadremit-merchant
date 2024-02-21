
// Component2Sidebar.jsx
import React from 'react';

const Component2Sidebar = ({ setSelectedComponent }) => {
  const handleComponentClick = (component) => {
    setSelectedComponent(component);
  };

  return (
    <div style={{ width: '200px', backgroundColor: '#f0f0f0' }}>
      <ul>
        <li onClick={() => handleComponentClick('Component1')}>Business</li>
        <li onClick={() => handleComponentClick('Component2')}>Ish</li>
        <li onClick={() => handleComponentClick('Component3')}>Component 3</li>
      </ul>
    </div>
  );
};

export default Component2Sidebar;