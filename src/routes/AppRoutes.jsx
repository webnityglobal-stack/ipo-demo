import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../components/Home';
import IpoDetails from '../components/IpoDetails';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/ipo/:slug" element={<IpoDetails />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default AppRoutes;
