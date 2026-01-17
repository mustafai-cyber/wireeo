import { useState } from 'react';
import useStore from '../../store/useStore';

const Toolbar = () => {
  const { configurator, addElement, updateElement, deleteElement, selectElement } = useStore();
  const [textInput, setTextInput] = useState('');
  const [fontSize, setFontSize] = useState(24);
  const [fontColor, setFontColor] = useState('#000000');

  // Predefined icons/symbols (using emoji or simple symbols for demo)
  const icons = [
    { name: 'Light', symbol: '💡' },
    { name: 'Power', symbol: '⚡' },
    { name: 'Switch', symbol: '🔘' },
    { name: 'Socket', symbol: '🔌' },
    { name: 'Panel', symbol: '📊' },
    { name: 'Warning', symbol: '⚠️' },
  ];

  const handleAddText = () => {
    if (!textInput.trim()) return;

    addElement({
      type: 'text',
      text: textInput,
      x: 100,
      y: 100,
      fontSize,
      color: fontColor,
      width: 200,
      height: 50,
      rotation: 0,
    });
    setTextInput('');
  };

  const handleAddIcon = (symbol) => {
    addElement({
      type: 'icon',
      text: symbol,
      x: 150,
      y: 150,
      fontSize: 48,
      color: '#000000',
      width: 60,
      height: 60,
      rotation: 0,
    });
  };

  const handleUploadImage = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      addElement({
        type: 'image',
        src: e.target.result,
        x: 200,
        y: 200,
        width: 100,
        height: 100,
        rotation: 0,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteSelected = () => {
    if (configurator.selectedElementId) {
      deleteElement(configurator.selectedElementId);
    }
  };

  const selectedElement = configurator.elements.find(el => el.id === configurator.selectedElementId);

  const handleUpdateSelected = (updates) => {
    if (selectedElement) {
      updateElement(selectedElement.id, updates);
    }
  };

  return (
    <div className="p-4 h-full overflow-y-auto">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Design Tools</h3>

      {/* Add Text */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Add Text</h4>
        <div className="space-y-2">
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Enter text..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex space-x-2">
            <input
              type="number"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              min="12"
              max="72"
              className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
            />
            <input
              type="color"
              value={fontColor}
              onChange={(e) => setFontColor(e.target.value)}
              className="w-10 h-8 border border-gray-300 rounded"
            />
          </div>
          <button
            onClick={handleAddText}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Add Text
          </button>
        </div>
      </div>

      {/* Add Icons */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Add Symbol/Icon</h4>
        <div className="grid grid-cols-3 gap-2">
          {icons.map((icon) => (
            <button
              key={icon.name}
              onClick={() => handleAddIcon(icon.symbol)}
              className="p-2 border border-gray-300 rounded hover:bg-gray-50 text-2xl"
              title={icon.name}
            >
              {icon.symbol}
            </button>
          ))}
        </div>
      </div>

      {/* Upload Image */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Upload Image</h4>
        <input
          type="file"
          accept="image/*"
          onChange={handleUploadImage}
          className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
      </div>

      {/* Selected Element Controls */}
      {selectedElement && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Edit Selected Element</h4>
          {selectedElement.type === 'text' && (
            <div className="space-y-2">
              <input
                type="text"
                value={selectedElement.text || ''}
                onChange={(e) => handleUpdateSelected({ text: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex space-x-2">
                <input
                  type="number"
                  value={selectedElement.fontSize || 24}
                  onChange={(e) => handleUpdateSelected({ fontSize: Number(e.target.value) })}
                  min="12"
                  max="72"
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                />
                <input
                  type="color"
                  value={selectedElement.color || '#000000'}
                  onChange={(e) => handleUpdateSelected({ color: e.target.value })}
                  className="w-10 h-8 border border-gray-300 rounded"
                />
              </div>
            </div>
          )}
          {selectedElement.type === 'icon' && (
            <div className="space-y-2">
              <input
                type="color"
                value={selectedElement.color || '#000000'}
                onChange={(e) => handleUpdateSelected({ color: e.target.value })}
                className="w-full h-8 border border-gray-300 rounded"
              />
            </div>
          )}
        </div>
      )}

      {/* Delete Button */}
      <div className="mb-6">
        <button
          onClick={handleDeleteSelected}
          disabled={!configurator.selectedElementId}
          className="w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Delete Selected
        </button>
      </div>

      {/* Elements List */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Elements ({configurator.elements.length})</h4>
        <div className="space-y-1 max-h-40 overflow-y-auto">
          {configurator.elements.map((element) => (
            <div
              key={element.id}
              onClick={() => selectElement(element.id)}
              className={`p-2 rounded cursor-pointer text-sm ${
                element.id === configurator.selectedElementId
                  ? 'bg-blue-100 border border-blue-300'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              {element.type === 'text' && `Text: "${element.text?.substring(0, 20)}..."`}
              {element.type === 'icon' && `Icon: ${element.text}`}
              {element.type === 'image' && 'Image'}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Toolbar;