// src/pages/RangePage.jsx
import { useNavigate } from 'react-router-dom';
import { productRanges } from '../data/products';

const RangePage = () => {
  const navigate = useNavigate();

  const handleRangeSelect = (rangeId) => {
    navigate(`/products/${rangeId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Ranges</h1>
          <p className="text-xl text-gray-600">Choose a product range to explore our electrical solutions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productRanges.map((range) => (
            <div
              key={range.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleRangeSelect(range.id)}
            >
              <img
                src={range.imageUrl}
                alt={range.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{range.name}</h3>
                <p className="text-gray-600">{range.description}</p>
                <div className="mt-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    View Products →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RangePage;