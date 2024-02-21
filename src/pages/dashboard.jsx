// pages/index.js

import React, { useState } from 'react';
import Sidebar from '../components/dashboard/sidebar';
import Component1 from '../components/dashboard/component1';
import Component2 from '../components/dashboard/component2';
import Component3 from '../components/dashboard/component3';

const Dashboard = () => {
  const [selectedComponent, setSelectedComponent] = useState('Component1');

  const renderComponent = () => {
    switch (selectedComponent) {
      case 'Component1':
        return <Component1 />;
      case 'Component2':
        return <Component2 />;
      case 'Component3':
        return <Component3 />;
      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar setSelectedComponent={setSelectedComponent} />
      <div style={{ marginLeft: '20px' }}>
        {renderComponent()}
      </div>
    </div>
  );
};

export default Dashboard;
