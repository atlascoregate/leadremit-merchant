// Dashboard.jsx
import React, { useState } from 'react';
import Sidebar from '../components/dashboard/sidebar';
import Component1 from '../components/dashboard/component1';
import Component2 from '../components/dashboard/component2';
import Component3 from '../components/dashboard/component3';
import Component2Sidebar from '../components/dashboard/mybusiness-sidebar';

const Dashboard = () => {
  const [selectedComponent, setSelectedComponent] = useState('Component1');

  const renderSidebar = () => {
    switch (selectedComponent) {
      case 'Component2':
        return <Component2Sidebar setSelectedComponent={setSelectedComponent} />;
      default:
        return <Sidebar setSelectedComponent={setSelectedComponent} />;
    }
  };

  return (
    <div style={{ display: 'flex' }}>
      {renderSidebar()}
      <div style={{ marginLeft: '20px' }}>
        {selectedComponent === 'Component1' && <Component1 />}
        {selectedComponent === 'Component2' && <Component2 />}
        {selectedComponent === 'Component3' && <Component3 />}
      </div>
    </div>
  );
};

export default Dashboard;

