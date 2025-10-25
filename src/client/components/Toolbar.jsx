import React from 'react';
import './Toolbar.css';

export default function Toolbar() {
  const handleDragStart = (e, blockType) => {
    e.dataTransfer.setData("block/type", blockType);
  };

  const toolbarItems = [
    { type: 'heading', label: 'Heading', icon: '📝' },
    { type: 'paragraph', label: 'Paragraph', icon: '📄' },
    { type: 'line', label: 'Line', icon: '➖' },
    { type: 'image', label: 'Image', icon: '🖼️' }
  ];

  return (
    <div className="toolbar">
      <h3>Elements</h3>
      <div className="toolbar-items">
        {toolbarItems.map(item => (
          <div
            key={item.type}
            className="toolbar-item"
            draggable
            onDragStart={(e) => handleDragStart(e, item.type)}
          >
            <span className="toolbar-icon">{item.icon}</span>
            <span className="toolbar-label">{item.label}</span>
          </div>
        ))}
      </div>
      <div className="toolbar-instructions">
        <p>Drag elements to the canvas to start building your PDF</p>
      </div>
    </div>
  );
}