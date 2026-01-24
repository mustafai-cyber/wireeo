import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import Products from './pages/Products';
import ProductsBrowse from './pages/ProductsBrowse';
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
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ProductPage from './pages/ProductPage';
import EditorPage from './pages/EditorPage';
import ProductExperience from './pages/ProductExperience';
import Ranges from './pages/Ranges';
import TabbedRanges from './pages/TabbedRanges';
import { generateProductPDF } from './utils/pdfGenerator';
import useStore from './store/useStore';

function App() {
  const { closeToast, clearPendingCollection, clearPendingPdfCollection } = useStore();

  useEffect(() => {
    const handleGeneratePdf = async (event) => {
      const { products } = event.detail;
      try {
        await generateProductPDF(products);
        // Clear pending collection and close toast after successful PDF generation
        clearPendingCollection();
        clearPendingPdfCollection();
        closeToast();
      } catch (error) {
        console.error('Failed to generate PDF:', error);
        // You could show an error toast here if needed
      }
    };

    window.addEventListener('generatePdf', handleGeneratePdf);
    return () => window.removeEventListener('generatePdf', handleGeneratePdf);
  }, [closeToast, clearPendingCollection]);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/products" element={<Layout><Products /></Layout>} />
        <Route path="/products/browse" element={<ProductsBrowse />} />
        <Route path="/products/ranges" element={<TabbedRanges />} />
        <Route path="/products/range/:rangeId" element={<ProductsInRange />} />
        <Route path="/products/detail/:id" element={<ProductDetail />} />
        <Route path="/editor/:productId" element={<EditorPage />} />
        <Route path="/ranges" element={<Ranges />} />
        <Route path="/product-experience" element={<ProductExperience />} />
        <Route path="/tabbed-ranges" element={<TabbedRanges />} />
        <Route path="/products/:rangeId" element={<ProductPage />} />
        <Route path="/solutions" element={<Layout><Solutions /></Layout>} />
        <Route path="/projects" element={<Layout><Projects /></Layout>} />
        <Route path="/resources" element={<Layout><Resources /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />
        <Route path="/legal/:page" element={<Layout><Legal /></Layout>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        {/* Add more admin routes */}
      </Routes>
    </Router>
  );
}

export default App;