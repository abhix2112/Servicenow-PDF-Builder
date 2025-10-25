import React, { useState } from 'react';
import { componentCategories } from '../../utils/components.ts';
import { pdfTemplates } from '../../utils/templates.ts';
import './EnhancedToolbar.css';

export default function EnhancedToolbar({ 
  onSave, 
  onLoad, 
  onPreviewPDF, 
  onExportHTML, 
  onExportCSS,
  onLoadTemplate,
  onGenerateCodeSnippet,
  layout
}) {
  const [activeCategory, setActiveCategory] = useState('text');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showCodeSnippet, setShowCodeSnippet] = useState(false);

  const handleDragStart = (e, componentType) => {
    e.dataTransfer.setData("component/type", componentType.type);
    e.dataTransfer.setData("component/props", JSON.stringify(componentType.defaultProps));
  };

  const handleTemplateSelect = (template) => {
    onLoadTemplate(template);
    setShowTemplates(false);
  };

  const generateCodeSnippet = () => {
    // Extract dynamic props from layout
    const dynamicProps = {};
    layout.blocks.forEach(block => {
      if (block.isDynamic && block.dynamicKey) {
        dynamicProps[block.dynamicKey] = {
          type: inferPropType(block),
          description: `Dynamic value for ${block.type} element`,
          example: getExampleValue(block)
        };
      }
    });

    const codeSnippet = `
// ServiceNow PDF Generator API Call
// Replace 'YOUR_LAYOUT_SYS_ID' with the actual sys_id of your saved layout

const generatePDF = async () => {
  try {
    // Dynamic data to populate the PDF
    const dynamicData = {
${Object.entries(dynamicProps).map(([key, prop]) => 
  `      ${key}: ${JSON.stringify(prop.example)}, // ${prop.description}`
).join('\n')}
    };

    // GlideAjax call to generate PDF
    const ajax = new GlideAjax('PDFGenerator');
    ajax.addParam('sysparm_name', 'generatePDF');
    ajax.addParam('sysparm_layout_id', 'YOUR_LAYOUT_SYS_ID');
    ajax.addParam('sysparm_dynamic_data', JSON.stringify(dynamicData));
    ajax.addParam('sysparm_pdf_name', '${layout.metadata?.pdfName || 'document.pdf'}');
    
    ajax.getXMLAnswer((response) => {
      const result = JSON.parse(response);
      if (result.success) {
        console.log('PDF generated successfully:', result.data);
        // Handle successful PDF generation
        // You can download or display the PDF here
      } else {
        console.error('PDF generation failed:', result.error);
      }
    });
    
  } catch (error) {
    console.error('Error generating PDF:', error);
  }
};

// Call the function to generate PDF
generatePDF();

// Alternative: REST API call (if you prefer REST over GlideAjax)
const generatePDFRest = async () => {
  try {
    const dynamicData = {
${Object.entries(dynamicProps).map(([key, prop]) => 
  `      ${key}: ${JSON.stringify(prop.example)}, // ${prop.description}`
).join('\n')}
    };

    const response = await fetch('/api/now/table/x_984044_pdf_build_layout/YOUR_LAYOUT_SYS_ID', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'X-UserToken': window.g_ck
      }
    });
    
    const layoutData = await response.json();
    
    // Process layout with dynamic data
    // (You would implement the client-side PDF generation logic here)
    
  } catch (error) {
    console.error('Error:', error);
  }
};

/*
Dynamic Properties Available:
${Object.entries(dynamicProps).map(([key, prop]) => 
  `- ${key}: ${prop.type} - ${prop.description}`
).join('\n')}

Usage Examples:
1. Save your layout first using the Save button
2. Copy the sys_id from the saved layout
3. Replace 'YOUR_LAYOUT_SYS_ID' with the actual sys_id
4. Customize the dynamicData object with your values
5. Call generatePDF() from your script
*/`;

    return codeSnippet;
  };

  const inferPropType = (block) => {
    switch (block.type) {
      case 'list':
      case 'table':
        return 'array';
      case 'image':
        return 'string';
      default:
        return 'string';
    }
  };

  const getExampleValue = (block) => {
    switch (block.type) {
      case 'heading':
      case 'paragraph':
      case 'label':
        return 'Sample Text';
      case 'image':
        return 'https://example.com/image.jpg';
      case 'list':
        return ['Item 1', 'Item 2', 'Item 3'];
      case 'table':
        return [['Row 1 Col 1', 'Row 1 Col 2'], ['Row 2 Col 1', 'Row 2 Col 2']];
      default:
        return 'Sample Value';
    }
  };

  const activeComponents = componentCategories.find(cat => cat.id === activeCategory)?.components || [];

  return (
    <div className={`enhanced-toolbar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="toolbar-header">
        <h2>PDF Builder</h2>
        <button 
          className="collapse-btn"
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? 'Expand Toolbar' : 'Collapse Toolbar'}
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      {!isCollapsed && (
        <>
          {/* Action Buttons */}
          <div className="toolbar-section">
            <h3>Actions</h3>
            <div className="action-buttons">
              <button className="action-btn save-btn" onClick={onSave} title="Save Layout">
                💾 Save
              </button>
              <button className="action-btn load-btn" onClick={onLoad} title="Load Layout">
                📁 Load
              </button>
              <button className="action-btn template-btn" onClick={() => setShowTemplates(true)} title="Load Template">
                📋 Templates
              </button>
              <button className="action-btn preview-btn" onClick={onPreviewPDF} title="Preview PDF">
                👁️ Preview PDF
              </button>
              <button className="action-btn code-btn" onClick={() => setShowCodeSnippet(true)} title="Generate Code">
                💻 Get Code
              </button>
              <button className="action-btn export-btn" onClick={onExportHTML} title="Export HTML">
                📄 Export HTML
              </button>
            </div>
          </div>

          {/* Component Categories */}
          <div className="toolbar-section">
            <h3>Components</h3>
            <div className="category-tabs">
              {componentCategories.map(category => (
                <button
                  key={category.id}
                  className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                  title={category.name}
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-name">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Components Grid */}
          <div className="toolbar-section">
            <h3>{componentCategories.find(cat => cat.id === activeCategory)?.name}</h3>
            <div className="components-grid">
              {activeComponents.map(component => (
                <div
                  key={component.type}
                  className="component-item"
                  draggable
                  onDragStart={(e) => handleDragStart(e, component)}
                  title={component.label}
                >
                  <span className="component-icon">{component.icon}</span>
                  <span className="component-label">{component.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="toolbar-section">
            <div className="instructions">
              <h4>How to Use:</h4>
              <ul>
                <li>Select a category above</li>
                <li>Drag components to the canvas</li>
                <li>Click elements to select and edit them</li>
                <li>Use properties panel for dynamic data</li>
                <li>Save your work and get API code</li>
              </ul>
            </div>
          </div>
        </>
      )}

      {/* Templates Modal */}
      {showTemplates && (
        <div className="modal-overlay" onClick={() => setShowTemplates(false)}>
          <div className="modal-content templates-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>PDF Templates</h3>
              <button onClick={() => setShowTemplates(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="templates-grid">
                {pdfTemplates.map(template => (
                  <div
                    key={template.id}
                    className="template-card"
                    onClick={() => handleTemplateSelect(template)}
                  >
                    <div className="template-preview">
                      <div className="template-icon">📄</div>
                    </div>
                    <div className="template-info">
                      <h4>{template.name}</h4>
                      <p>{template.description}</p>
                      <span className="template-category">{template.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Code Snippet Modal */}
      {showCodeSnippet && (
        <div className="modal-overlay" onClick={() => setShowCodeSnippet(false)}>
          <div className="modal-content code-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>API Code Snippet</h3>
              <button onClick={() => setShowCodeSnippet(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="code-instructions">
                <p>Copy this code to generate PDFs programmatically with your layout:</p>
              </div>
              <div className="code-container">
                <pre className="code-block">
                  <code>{generateCodeSnippet()}</code>
                </pre>
                <button 
                  className="copy-code-btn"
                  onClick={() => {
                    navigator.clipboard.writeText(generateCodeSnippet());
                    alert('Code copied to clipboard!');
                  }}
                >
                  📋 Copy Code
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}