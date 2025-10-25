import React, { useRef, useState } from "react";
import { getComponentByType } from '../../utils/components.ts';
import './Canvas.css';

export default function Canvas({ layout, setLayout, selectedId, setSelectedId }) {
  const canvasRef = useRef(null);
  const [draggedElement, setDraggedElement] = useState(null);

  const handleDrop = (ev) => {
    ev.preventDefault();
    const componentType = ev.dataTransfer.getData("component/type");
    const componentPropsStr = ev.dataTransfer.getData("component/props");
    
    if (!componentType) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ev.clientX - rect.left;  
    const y = ev.clientY - rect.top;
    
    const id = "block_" + Date.now() + "_" + Math.random().toString(36).substr(2, 5);
    
    let defaultProps;
    try {
      defaultProps = JSON.parse(componentPropsStr);
    } catch (e) {
      const component = getComponentByType(componentType);
      defaultProps = component?.defaultProps || {};
    }
    
    const newBlock = {
      id,
      ...defaultProps,
      x: Math.max(0, x),
      y: Math.max(0, y)
    };
    
    setLayout({ ...layout, blocks: [...layout.blocks, newBlock] });
    setSelectedId(id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleBlockClick = (blockId, e) => {
    e.stopPropagation();
    setSelectedId(blockId);
  };

  const handleBlockDragEnd = (blockId, e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const newX = Math.max(0, e.clientX - rect.left - 50); // Offset for better positioning
    const newY = Math.max(0, e.clientY - rect.top - 25);
    
    setLayout({
      ...layout,
      blocks: layout.blocks.map(block => {
        if (block.id === blockId) {
          if (block.type === 'line') {
            const deltaX = newX - block.x1;
            const deltaY = newY - block.y1;
            return {
              ...block,
              x1: newX,
              y1: newY,
              x2: block.x2 + deltaX,
              y2: block.y2 + deltaY
            };
          } else {
            return { ...block, x: newX, y: newY };
          }
        }
        return block;
      })
    });
  };

  const handleCanvasClick = () => {
    setSelectedId(null);
  };

  const renderBlock = (block) => {
    const isSelected = selectedId === block.id;
    const commonProps = {
      key: block.id,
      className: `canvas-block ${isSelected ? 'selected' : ''}`,
      onClick: (e) => handleBlockClick(block.id, e),
      draggable: true,
      onDragEnd: (e) => handleBlockDragEnd(block.id, e),
      style: {
        position: 'absolute',
        left: block.x || 0,
        top: block.y || 0,
        width: block.width || 'auto',
        height: block.height || 'auto',
        cursor: 'move',
        userSelect: 'none'
      }
    };

    switch (block.type) {
      case 'heading':
      case 'paragraph':
      case 'label':
        return (
          <div {...commonProps} style={{
            ...commonProps.style,
            fontSize: block.fontSize || 14,
            fontFamily: block.fontFamily || 'Arial',
            fontWeight: block.fontWeight || 'normal',
            fontStyle: block.fontStyle || 'normal',
            color: block.color || '#000000',
            backgroundColor: block.backgroundColor || 'transparent',
            textAlign: block.textAlign || 'left',
            padding: block.padding || 0,
            border: block.border || 'none',
            borderRadius: block.borderRadius || 0,
            lineHeight: block.lineHeight || 1.2,
            letterSpacing: block.letterSpacing || 'normal',
            textDecoration: block.textDecoration || 'none'
          }}>
            {block.text || 'Text'}
          </div>
        );

      case 'rectangle':
        return (
          <div {...commonProps} style={{
            ...commonProps.style,
            width: block.width || 100,
            height: block.height || 100,
            backgroundColor: block.fill || '#f0f0f0',
            border: `${block.strokeWidth || 1}px solid ${block.stroke || '#000000'}`,
            borderRadius: block.borderRadius || 0,
            opacity: block.opacity || 1
          }} />
        );

      case 'circle':
        return (
          <div {...commonProps} style={{
            ...commonProps.style,
            width: block.width || 100,
            height: block.height || 100,
            backgroundColor: block.fill || '#f0f0f0',
            border: `${block.strokeWidth || 1}px solid ${block.stroke || '#000000'}`,
            borderRadius: '50%',
            opacity: block.opacity || 1
          }} />
        );

      case 'line':
        const lineWidth = Math.sqrt(Math.pow(block.x2 - block.x1, 2) + Math.pow(block.y2 - block.y1, 2));
        const angle = Math.atan2(block.y2 - block.y1, block.x2 - block.x1) * 180 / Math.PI;
        
        return (
          <div {...commonProps} style={{
            ...commonProps.style,
            left: block.x1 || 0,
            top: block.y1 || 0,
            width: lineWidth,
            height: block.strokeWidth || 2,
            backgroundColor: block.stroke || '#000000',
            transformOrigin: '0 50%',
            transform: `rotate(${angle}deg)`,
            opacity: block.opacity || 1
          }} />
        );

      case 'image':
        return (
          <img {...commonProps} 
            src={block.src || ''} 
            alt={block.alt || ''}
            style={{
              ...commonProps.style,
              width: block.width || 100,
              height: block.height || 100,
              objectFit: 'cover',
              opacity: block.opacity || 1,
              border: block.border || 'none',
              borderRadius: block.borderRadius || 0
            }}
          />
        );

      case 'input':
        return (
          <div {...commonProps}>
            {block.label && <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>{block.label}</label>}
            <input
              type="text"
              placeholder={block.placeholder || ''}
              defaultValue={block.value || ''}
              disabled={block.disabled || false}
              required={block.required || false}
              style={{
                width: '100%',
                height: block.height || 30,
                padding: '4px 8px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                fontSize: '14px',
                ...block.style
              }}
            />
          </div>
        );

      case 'textarea':
        return (
          <div {...commonProps}>
            {block.label && <label style={{ fontSize: '12px', marginBottom: '4px', display: 'block' }}>{block.label}</label>}
            <textarea
              placeholder={block.placeholder || ''}
              defaultValue={block.value || ''}
              disabled={block.disabled || false}
              required={block.required || false}
              style={{
                width: '100%',
                height: block.height || 80,
                padding: '4px 8px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                fontSize: '14px',
                resize: 'none',
                ...block.style
              }}
            />
          </div>
        );

      case 'button':
        return (
          <button {...commonProps} style={{
            ...commonProps.style,
            width: block.width || 120,
            height: block.height || 35,
            fontSize: '14px',
            cursor: 'pointer',
            ...block.style
          }}>
            {block.value || 'Button'}
          </button>
        );

      case 'table':
        return (
          <div {...commonProps}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              border: block.borderStyle || '1px solid #dee2e6'
            }}>
              {block.headers && (
                <thead>
                  <tr>
                    {block.headers.map((header, index) => (
                      <th key={index} style={{
                        padding: '8px',
                        backgroundColor: '#f8f9fa',
                        border: block.borderStyle || '1px solid #dee2e6',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        ...block.headerStyle
                      }}>
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
              )}
              <tbody>
                {block.data && block.data.map((row, rowIndex) => (
                  <tr key={rowIndex} style={{
                    backgroundColor: block.alternateRowColor && rowIndex % 2 === 1 ? '#f8f9fa' : 'transparent'
                  }}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} style={{
                        padding: '6px 8px',
                        border: block.borderStyle || '1px solid #dee2e6',
                        fontSize: '11px',
                        ...block.cellStyle
                      }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'list':
        return (
          <div {...commonProps}>
            <ul style={{
              listStyleType: block.listType === 'bullet' ? 'disc' : 
                           block.listType === 'numbered' ? 'decimal' : 'none',
              padding: block.listType === 'none' ? 0 : '0 0 0 20px',
              margin: 0
            }}>
              {block.items && block.items.map((item, index) => (
                <li key={index} style={{
                  fontSize: '12px',
                  marginBottom: block.itemSpacing || 2,
                  lineHeight: 1.4
                }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        );

      default:
        return (
          <div {...commonProps} style={{
            ...commonProps.style,
            backgroundColor: '#f0f0f0',
            border: '1px dashed #999',
            padding: '10px',
            fontSize: '12px',
            color: '#666'
          }}>
            Unknown: {block.type}
          </div>
        );
    }
  };

  const getCanvasSize = () => {
    const { size, orientation, customWidth, customHeight } = layout.page;
    let width, height;
    
    switch (size) {
      case 'A4':
        width = 794; height = 1123; // A4 in pixels at 96 DPI
        break;
      case 'Letter':
        width = 816; height = 1056; // Letter in pixels at 96 DPI
        break;
      case 'Legal':
        width = 816; height = 1344; // Legal in pixels at 96 DPI
        break;
      case 'Custom':
        width = customWidth || 800;
        height = customHeight || 1000;
        break;
      default:
        width = 794; height = 1123;
    }
    
    if (orientation === 'landscape') {
      [width, height] = [height, width];
    }
    
    return { width, height };
  };

  const canvasSize = getCanvasSize();

  return (
    <div className="canvas-container">
      <div className="canvas-info">
        <span>Page: {layout.page.size} ({layout.page.orientation})</span>
        <span>Elements: {layout.blocks.length}</span>
        {selectedId && <span>Selected: {selectedId}</span>}
      </div>
      
      <div 
        ref={canvasRef}
        className="canvas"
        onClick={handleCanvasClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        style={{
          width: canvasSize.width,
          height: canvasSize.height,
          backgroundColor: layout.page.background || 'white',
          minHeight: canvasSize.height
        }}
      >
        {layout.blocks.map(renderBlock)}
        
        {/* Grid overlay for alignment help */}
        <div className="grid-overlay" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          opacity: 0.1,
          backgroundImage: `
            linear-gradient(to right, #000 1px, transparent 1px),
            linear-gradient(to bottom, #000 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }} />
      </div>
    </div>
  );
}