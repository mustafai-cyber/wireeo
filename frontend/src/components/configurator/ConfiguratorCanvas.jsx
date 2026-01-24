import { Stage, Layer, Image, Text, Transformer } from 'react-konva';
import { useEffect, useRef, useState } from 'react';
import useStore from '../../store/useStore';

const ConfiguratorCanvas = () => {
  const { configurator, updateElement, selectElement, clearSelection } = useStore();
  const [images, setImages] = useState({});
  const [selectedShape, setSelectedShape] = useState(null);
  const transformerRef = useRef();

  useEffect(() => {
    // Load base product image
    if (configurator.product?.baseImageUrl) {
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.src = configurator.product.baseImageUrl;
      img.onload = () => {
        setImages(prev => ({ ...prev, base: img }));
      };
      img.onerror = () => {
        console.warn(`Failed to load base image: ${configurator.product.baseImageUrl}`);
      };
    }

    // Load uploaded images
    configurator.elements
      .filter(el => el.type === 'image' && el.src)
      .forEach(element => {
        if (!images[element.id]) {
          const img = new window.Image();
          img.crossOrigin = 'anonymous';
          img.src = element.src;
          img.onload = () => {
            setImages(prev => ({ ...prev, [element.id]: img }));
          };
          img.onerror = () => {
            console.warn(`Failed to load image: ${element.src}`);
          };
        }
      });
  }, [configurator.product, configurator.elements]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (transformerRef.current && selectedShape) {
      transformerRef.current.nodes([selectedShape]);
      transformerRef.current.getLayer().batchDraw();
    }
  }, [selectedShape]);

  const handleSelect = (e) => {
    const shape = e.target;
    setSelectedShape(shape);
    selectElement(shape.id());
  };

  const handleDeselect = () => {
    setSelectedShape(null);
    clearSelection();
  };

  const handleDragEnd = (e) => {
    const shape = e.target;
    updateElement(shape.id(), {
      x: shape.x(),
      y: shape.y(),
    });
  };

  const handleTransformEnd = (e) => {
    const shape = e.target;
    updateElement(shape.id(), {
      x: shape.x(),
      y: shape.y(),
      width: shape.width() * shape.scaleX(),
      height: shape.height() * shape.scaleY(),
      rotation: shape.rotation(),
    });
    shape.scaleX(1);
    shape.scaleY(1);
  };

  const renderElement = (element) => {
    if (element.type === 'text') {
      return (
        <Text
          key={element.id}
          id={element.id}
          text={element.text || ''}
          fontSize={element.fontSize || 24}
          fontFamily="Arial"
          fill={element.color || '#000000'}
          x={element.x || 0}
          y={element.y || 0}
          width={element.width || 200}
          height={element.height || 50}
          rotation={element.rotation || 0}
          draggable
          onClick={handleSelect}
          onTap={handleSelect}
          onDragEnd={handleDragEnd}
          onTransformEnd={handleTransformEnd}
        />
      );
    } else if (element.type === 'icon') {
      return (
        <Text
          key={element.id}
          id={element.id}
          text={element.text || ''}
          fontSize={element.fontSize || 48}
          fontFamily="Arial"
          fill={element.color || '#000000'}
          x={element.x || 0}
          y={element.y || 0}
          width={element.width || 60}
          height={element.height || 60}
          rotation={element.rotation || 0}
          draggable
          onClick={handleSelect}
          onTap={handleSelect}
          onDragEnd={handleDragEnd}
          onTransformEnd={handleTransformEnd}
        />
      );
    } else if (element.type === 'image' && images[element.id]) {
      return (
        <Image
          key={element.id}
          id={element.id}
          image={images[element.id]}
          x={element.x || 0}
          y={element.y || 0}
          width={element.width || 100}
          height={element.height || 100}
          rotation={element.rotation || 0}
          draggable
          onClick={handleSelect}
          onTap={handleSelect}
          onDragEnd={handleDragEnd}
          onTransformEnd={handleTransformEnd}
        />
      );
    }
    return null;
  };

  return (
    <div className="flex-1 bg-gray-100 p-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="text-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Live Preview</h3>
          <p className="text-sm text-gray-600">Your configuration in real-time</p>
        </div>

        <div className="border-2 border-gray-200 rounded-lg overflow-hidden shadow-inner">
          <Stage
            width={600}
            height={400}
            onClick={handleDeselect}
            onTap={handleDeselect}
            className="bg-white"
          >
            <Layer>
              {/* Base product image */}
              {images.base && (
                <Image
                  image={images.base}
                  width={600}
                  height={400}
                  listening={false}
                />
              )}

              {/* Render elements */}
              {configurator.elements.map(renderElement)}

              {/* Transformer for selected element */}
              <Transformer
                ref={transformerRef}
                boundBoxFunc={(oldBox, newBox) => {
                  // Limit resize
                  if (newBox.width < 5 || newBox.height < 5) {
                    return oldBox;
                  }
                  return newBox;
                }}
              />
            </Layer>
          </Stage>
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500">
            Configuration ID: {configurator.configuration?.id || 'Not saved'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConfiguratorCanvas;