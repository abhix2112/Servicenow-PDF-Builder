import React, { useState, useEffect } from 'react';
import './PropertiesPanel.css';

export default function PropertiesPanel({ selectedBlock, onUpdateBlock, onDeleteBlock }) {
  const [properties, setProperties] = useState({});

  useEffect(() => {
    if (selectedBlock) {
      setProperties({ ...selectedBlock });
    } else {
      setProperties({});
    }
  }, [selectedBlock]);

  const handlePropertyChange = (key, value) => {
    const updatedProperties = { ...properties, [key]: value };
    setProperties(updatedProperties);
    onUpdateBlock(updatedProperties);
  };

  const handleDynamicToggle = (checked) => {
    const updatedProperties = { 
      ...properties, 
      isDynamic: checked,
      dynamicKey: checked ? (properties.dynamicKey || generateDynamicKey()) : undefined
    };
    setProperties(updatedProperties);
    onUpdateBlock(updatedProperties);
  };

  const generateDynamicKey = () => {
    const type = properties.type || 'element';
    const randomId = Math.random().toString(36).substr(2, 5);
    return `${type}_${randomId}`;
  };

  if (!selectedBlock) {
    return (
      <div className="properties-panel">
        <div className="properties-header">
          <h3>Properties</h3>
        </div>
        <div className="no-selection">
          <p>Select an element to edit its properties</p>
        </div>
      </div>
    );
  }

  const renderPropertyInput = (key, value, type = 'text') => {
    switch (type) {
      case 'color':
        return (
          <input
            type="color"
            value={value || '#000000'}
            onChange={(e) => handlePropertyChange(key, e.target.value)}
            className="property-input color-input"
          />
        );
      case 'number':
        return (
          <input
            type="number"
            value={value || 0}
            onChange={(e) => handlePropertyChange(key, parseInt(e.target.value) || 0)}
            className="property-input"
          />
        );
      case 'select':
        const options = getSelectOptions(key);
        return (
          <select
            value={value || ''}
            onChange={(e) => handlePropertyChange(key, e.target.value)}
            className="property-input"
          >
            {options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      case 'textarea':
        return (
          <textarea
            value={value || ''}
            onChange={(e) => handlePropertyChange(key, e.target.value)}
            className="property-input textarea-input"
            rows="3"
          />
        );
      default:
        return (
          <input
            type="text"
            value={value || ''}
            onChange={(e) => handlePropertyChange(key, e.target.value)}
            className="property-input"
          />
        );
    }
  };

  const getSelectOptions = (key) => {
    switch (key) {
      case 'fontFamily':
        return [
          { value: 'Arial', label: 'Arial' },
          { value: 'Helvetica', label: 'Helvetica' },
          { value: 'Times New Roman', label: 'Times New Roman' },
          { value: 'Georgia', label: 'Georgia' },
          { value: 'Courier New', label: 'Courier New' }
        ];
      case 'fontWeight':
        return [
          { value: 'normal', label: 'Normal' },
          { value: 'bold', label: 'Bold' },
          { value: '100', label: 'Thin' },
          { value: '300', label: 'Light' },
          { value: '500', label: 'Medium' },
          { value: '700', label: 'Bold' },
          { value: '900', label: 'Black' }
        ];
      case 'textAlign':
        return [
          { value: 'left', label: 'Left' },
          { value: 'center', label: 'Center' },
          { value: 'right', label: 'Right' },
          { value: 'justify', label: 'Justify' }
        ];
      case 'listType':
        return [
          { value: 'bullet', label: 'Bullet' },
          { value: 'numbered', label: 'Numbered' },
          { value: 'none', label: 'None' }
        ];
      default:
        return [];
    }
  };

  const canBeDynamic = (blockType) => {
    return ['heading', 'paragraph', 'label', 'image', 'input', 'textarea', 'button', 'list', 'table'].includes(blockType);
  };

  const renderDynamicSection = () => {
    if (!canBeDynamic(selectedBlock.type)) {
      return null;
    }

    return (
      <div className="property-group dynamic-section">
        <h4>🔄 Dynamic Data</h4>
        <div className="property-row">
          <label>Make Dynamic</label>
          <input
            type="checkbox"
            checked={properties.isDynamic || false}
            onChange={(e) => handleDynamicToggle(e.target.checked)}
            className="property-checkbox"
          />
        </div>
        {properties.isDynamic && (
          <>
            <div className="property-row">
              <label>Dynamic Key</label>
              {renderPropertyInput('dynamicKey', properties.dynamicKey)}
            </div>
            <div className="dynamic-info">
              <p>📌 Use this key in your API call to populate this element with dynamic data.</p>
              <div className="dynamic-example">
                <strong>Example usage:</strong>
                <code>{`{{${properties.dynamicKey || 'your_key'}}}`}</code>
              </div>
              {selectedBlock.type === 'image' && (
                <p>💡 For images, provide the full URL in your dynamic data.</p>
              )}
              {(selectedBlock.type === 'list' || selectedBlock.type === 'table') && (
                <p>💡 For {selectedBlock.type}s, provide an array in your dynamic data.</p>
              )}
            </div>
          </>
        )}
      </div>
    );
  };

  const renderProperties = () => {
    const commonProps = ['x', 'y', 'width', 'height'];
    const textProps = ['text', 'fontSize', 'fontFamily', 'fontWeight', 'textAlign', 'color', 'backgroundColor'];
    const shapeProps = ['fill', 'stroke', 'strokeWidth', 'opacity', 'borderRadius'];
    const formProps = ['label', 'placeholder', 'value', 'required', 'disabled'];

    return (
      <div className="properties-list">
        {/* Dynamic Data Section */}
        {renderDynamicSection()}

        {/* Position & Size */}
        <div className="property-group">
          <h4>Position & Size</h4>
          {commonProps.map(prop => (
            properties.hasOwnProperty(prop) && (
              <div key={prop} className="property-row">
                <label>{prop.toUpperCase()}</label>
                {renderPropertyInput(prop, properties[prop], 'number')}
              </div>
            )
          ))}
        </div>

        {/* Text Properties */}
        {(selectedBlock.type === 'heading' || selectedBlock.type === 'paragraph' || selectedBlock.type === 'label') && (
          <div className="property-group">
            <h4>Text</h4>
            <div className="property-row">
              <label>Text {properties.isDynamic && <span className="dynamic-indicator">🔄</span>}</label>
              {properties.isDynamic ? (
                <div className="dynamic-text-input">
                  {renderPropertyInput('text', properties.text, 'textarea')}
                  <small>Use {`{{${properties.dynamicKey}}}`} for dynamic content</small>
                </div>
              ) : (
                renderPropertyInput('text', properties.text, 'textarea')
              )}
            </div>
            {textProps.slice(1).map(prop => (
              <div key={prop} className="property-row">
                <label>{prop.charAt(0).toUpperCase() + prop.slice(1).replace(/([A-Z])/g, ' $1')}</label>
                {prop === 'fontSize' ? renderPropertyInput(prop, properties[prop], 'number') :
                 prop === 'color' || prop === 'backgroundColor' ? renderPropertyInput(prop, properties[prop], 'color') :
                 ['fontFamily', 'fontWeight', 'textAlign'].includes(prop) ? renderPropertyInput(prop, properties[prop], 'select') :
                 renderPropertyInput(prop, properties[prop])}
              </div>
            ))}
          </div>
        )}

        {/* Shape Properties */}
        {(selectedBlock.type === 'rectangle' || selectedBlock.type === 'circle') && (
          <div className="property-group">
            <h4>Appearance</h4>
            {shapeProps.map(prop => (
              <div key={prop} className="property-row">
                <label>{prop.charAt(0).toUpperCase() + prop.slice(1).replace(/([A-Z])/g, ' $1')}</label>
                {prop === 'fill' || prop === 'stroke' ? renderPropertyInput(prop, properties[prop], 'color') :
                 ['strokeWidth', 'opacity', 'borderRadius'].includes(prop) ? renderPropertyInput(prop, properties[prop], 'number') :
                 renderPropertyInput(prop, properties[prop])}
              </div>
            ))}
          </div>
        )}

        {/* Line Properties */}
        {selectedBlock.type === 'line' && (
          <div className="property-group">
            <h4>Line</h4>
            <div className="property-row">
              <label>Start X</label>
              {renderPropertyInput('x1', properties.x1, 'number')}
            </div>
            <div className="property-row">
              <label>Start Y</label>
              {renderPropertyInput('y1', properties.y1, 'number')}
            </div>
            <div className="property-row">
              <label>End X</label>
              {renderPropertyInput('x2', properties.x2, 'number')}
            </div>
            <div className="property-row">
              <label>End Y</label>
              {renderPropertyInput('y2', properties.y2, 'number')}
            </div>
            <div className="property-row">
              <label>Color</label>
              {renderPropertyInput('stroke', properties.stroke, 'color')}
            </div>
            <div className="property-row">
              <label>Width</label>
              {renderPropertyInput('strokeWidth', properties.strokeWidth, 'number')}
            </div>
          </div>
        )}

        {/* Image Properties */}
        {selectedBlock.type === 'image' && (
          <div className="property-group">
            <h4>Image</h4>
            <div className="property-row">
              <label>Source URL {properties.isDynamic && <span className="dynamic-indicator">🔄</span>}</label>
              {properties.isDynamic ? (
                <div className="dynamic-text-input">
                  {renderPropertyInput('src', properties.src)}
                  <small>Use {`{{${properties.dynamicKey}}}`} for dynamic image URL</small>
                </div>
              ) : (
                renderPropertyInput('src', properties.src)
              )}
            </div>
            <div className="property-row">
              <label>Alt Text</label>
              {renderPropertyInput('alt', properties.alt)}
            </div>
          </div>
        )}

        {/* Form Properties */}
        {['input', 'textarea', 'button', 'checkbox', 'radio', 'select'].includes(selectedBlock.type) && (
          <div className="property-group">
            <h4>Form Element</h4>
            {formProps.map(prop => (
              properties.hasOwnProperty(prop) && (
                <div key={prop} className="property-row">
                  <label>
                    {prop.charAt(0).toUpperCase() + prop.slice(1)}
                    {(prop === 'value' || prop === 'label') && properties.isDynamic && <span className="dynamic-indicator">🔄</span>}
                  </label>
                  {prop === 'required' || prop === 'disabled' ? (
                    <input
                      type="checkbox"
                      checked={properties[prop] || false}
                      onChange={(e) => handlePropertyChange(prop, e.target.checked)}
                      className="property-checkbox"
                    />
                  ) : (
                    <div>
                      {renderPropertyInput(prop, properties[prop])}
                      {(prop === 'value' || prop === 'label') && properties.isDynamic && (
                        <small>Use {`{{${properties.dynamicKey}}}`} for dynamic content</small>
                      )}
                    </div>
                  )}
                </div>
              )
            ))}
          </div>
        )}

        {/* List Properties */}
        {selectedBlock.type === 'list' && (
          <div className="property-group">
            <h4>List</h4>
            <div className="property-row">
              <label>List Type</label>
              {renderPropertyInput('listType', properties.listType, 'select')}
            </div>
            <div className="property-row">
              <label>Items {properties.isDynamic && <span className="dynamic-indicator">🔄</span>}</label>
              {properties.isDynamic ? (
                <div className="dynamic-text-input">
                  <textarea
                    value={(properties.items || []).join('\n')}
                    onChange={(e) => handlePropertyChange('items', e.target.value.split('\n').filter(item => item.trim()))}
                    className="property-input textarea-input"
                    rows="4"
                    placeholder="Sample items (will be replaced by dynamic data)"
                  />
                  <small>Dynamic data should be an array: ["Item 1", "Item 2", "Item 3"]</small>
                </div>
              ) : (
                <textarea
                  value={(properties.items || []).join('\n')}
                  onChange={(e) => handlePropertyChange('items', e.target.value.split('\n').filter(item => item.trim()))}
                  className="property-input textarea-input"
                  rows="4"
                  placeholder="Item 1&#10;Item 2&#10;Item 3"
                />
              )}
            </div>
          </div>
        )}

        {/* Table Properties */}
        {selectedBlock.type === 'table' && (
          <div className="property-group">
            <h4>Table</h4>
            <div className="property-row">
              <label>Rows</label>
              {renderPropertyInput('rows', properties.rows, 'number')}
            </div>
            <div className="property-row">
              <label>Columns</label>
              {renderPropertyInput('columns', properties.columns, 'number')}
            </div>
            <div className="property-row">
              <label>Headers (comma separated)</label>
              <input
                type="text"
                value={(properties.headers || []).join(', ')}
                onChange={(e) => handlePropertyChange('headers', e.target.value.split(',').map(h => h.trim()))}
                className="property-input"
                placeholder="Header 1, Header 2, Header 3"
              />
            </div>
            <div className="property-row">
              <label>Data {properties.isDynamic && <span className="dynamic-indicator">🔄</span>}</label>
              {properties.isDynamic ? (
                <div className="dynamic-text-input">
                  <textarea
                    value="Sample table data (will be replaced by dynamic data)"
                    readOnly
                    className="property-input textarea-input"
                    rows="3"
                  />
                  <small>Dynamic data should be a 2D array: [["Row1Col1", "Row1Col2"], ["Row2Col1", "Row2Col2"]]</small>
                </div>
              ) : (
                <textarea
                  value={JSON.stringify(properties.data || [], null, 2)}
                  onChange={(e) => {
                    try {
                      const data = JSON.parse(e.target.value);
                      handlePropertyChange('data', data);
                    } catch (error) {
                      // Invalid JSON, ignore
                    }
                  }}
                  className="property-input textarea-input"
                  rows="4"
                  placeholder='[["Row 1 Col 1", "Row 1 Col 2"]]'
                />
              )}
            </div>
            <div className="property-row">
              <label>Alternate Row Color</label>
              <input
                type="checkbox"
                checked={properties.alternateRowColor || false}
                onChange={(e) => handlePropertyChange('alternateRowColor', e.target.checked)}
                className="property-checkbox"
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="properties-panel">
      <div className="properties-header">
        <h3>Properties</h3>
        <div className="header-actions">
          <span className="element-type">{selectedBlock.type}</span>
          {properties.isDynamic && <span className="dynamic-badge">🔄 Dynamic</span>}
          <button 
            className="delete-btn"
            onClick={() => onDeleteBlock(selectedBlock.id)}
            title="Delete Element"
          >
            🗑️
          </button>
        </div>
      </div>
      
      <div className="properties-content">
        {renderProperties()}
      </div>
    </div>
  );
}