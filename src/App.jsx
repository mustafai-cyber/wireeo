import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import Products from './pages/Products';
import ProductsBrowse from './pages/ProductsBrowse';
import ProductsRanges from './pages/ProductsRanges';
import ProductsInRange from './pages/ProductsInRange';
import ProductDetail from './pages/products/ProductDetail';
import Projects from './pages/Projects';
import Resources from './pages/Resources';
import About from './pages/About';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import RangePage from './pages/RangePage';
import ProductPage from './pages/ProductPage';
import EditorPage from './pages/EditorPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/products" element={<Layout><Products /></Layout>} />
        <Route path="/products/browse" element={<ProductsBrowse />} />
        <Route path="/products/ranges" element={<ProductsRanges />} />
        <Route path="/products/range/:rangeId" element={<ProductsInRange />} />
        <Route path="/products/detail/:id" element={<ProductDetail />} />
        <Route path="/editor/:productId" element={<EditorPage />} />
        <Route path="/ranges" element={<RangePage />} />
        <Route path="/products/:rangeId" element={<ProductPage />} />
        <Route path="/solutions" element={<Layout><Solutions /></Layout>} />
        <Route path="/projects" element={<Layout><Projects /></Layout>} />
        <Route path="/resources" element={<Layout><Resources /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/legal/:page" element={<Layout><Legal /></Layout>} />
        <Route path="/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        {/* Add more admin routes */}
      </Routes>
    </Router>
  );
}

export default App;