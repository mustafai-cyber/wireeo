import useStore from '../../store/useStore';
import ConfiguratorCanvas from './ConfiguratorCanvas';
import Toolbar from './Toolbar';

const Configurator = ({ navigate, isFromProjects }) => {
  const { configurator, markProductAsEdited } = useStore();

  const handleSave = () => {
    // Mark the product as edited so it shows the "Add" button in collection
    if (configurator.product?.id) {
      markProductAsEdited(configurator.product.id);
    }
    
    // Navigate based on where we came from
    if (isFromProjects) {
      navigate('/products/ranges?tab=projects');
    } else {
      navigate('/products/ranges?tab=collection');
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Canvas Section */}
      <div className="flex-1 flex flex-col">
        <div className="bg-white p-4 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            {configurator.product?.name} - Design Editor
          </h2>
          <p className="text-sm text-gray-600">
            Drag, resize, and rotate elements on the canvas
          </p>
        </div>
        <div className="flex-1 p-4">
          <ConfiguratorCanvas />
        </div>
        <div className="bg-white p-4 border-t flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Elements: {configurator.elements.length} | Selected: {configurator.selectedElementId || 'None'}
          </div>
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>

      {/* Toolbar Section */}
      <div className="w-80 bg-white border-l shadow-lg">
        <Toolbar />
      </div>
    </div>
  );
};

export default Configurator;