// src/pages/EditorPage.jsx
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { getProductById, getRangeById } from '../data/products';
import useStore from '../store/useStore';
import Configurator from '../components/configurator/Configurator';

const EditorPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { setProduct, markProductAsEdited } = useStore();

  const product = getProductById(productId);
  const range = product ? getRangeById(product.rangeId) : null;

  // Check if we're coming from projects tab
  const isFromProjects = window.location.search.includes('from=projects');

  useEffect(() => {
    if (product) {
      setProduct(product);
      markProductAsEdited(productId);
    }
  }, [product, setProduct, markProductAsEdited, productId]);

  if (!product || !range) {
    return <div className="min-h-screen flex items-center justify-center">Product not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate(isFromProjects ? '/products/ranges?tab=projects' : '/products/ranges?tab=collection')}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                ← Back to {isFromProjects ? 'Projects' : 'Collection'}
              </button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{product.name}</h1>
                <p className="text-sm text-gray-600">{range.name} • {product.description}</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Product ID: {product.id}
            </div>
          </div>
        </div>
      </div>

      <Configurator navigate={navigate} isFromProjects={isFromProjects} />
    </div>
  );
};

export default EditorPage;