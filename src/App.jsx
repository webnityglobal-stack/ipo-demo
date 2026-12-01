import React from 'react';
import AppRoutes from './routes/AppRoutes';
import Header from './components/Header';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="app-shell">
      <Header />
      <AppRoutes />
      <Footer />
    </div>
  );
};

export default App;
