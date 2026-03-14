import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { MenuPage } from './pages/MenuPage';
import { SpinPage } from './pages/SpinPage';
import { LoyaltyPage } from './pages/LoyaltyPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/spin" element={<SpinPage />} />
          <Route path="/loyalty" element={<LoyaltyPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
