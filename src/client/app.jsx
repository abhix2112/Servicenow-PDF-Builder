import React, { useState, useCallback, useMemo } from 'react';
import EnhancedToolbar from './components/EnhancedToolbar.jsx';
import Canvas from './components/Canvas.jsx';
import PropertiesPanel from './components/PropertiesPanel.jsx';
import { LayoutService } from './services/LayoutService.js';
import { PDFService } from './services/PDFService.js';
import './app.css';

export default function App() {
  const [layout, setLayout] = useState({
    page: { 
      size: "A4", 
      orientation: "portrait", 
      margin: { top: 20, right: 20, bottom: 20, left: 20 },
      background: '#ffffff'
    },
    blocks: [],
    metadata: {
      name: 'Untitled Layout',
      description: '',
      version: '1.0.0',
      author: '',
      created: new Date().toISOString(),
      modified: new Date().toISOString(),
      pdfName: 'document.pdf'
    },
    dynamicProps: {}
  });
  
  const [selectedId, setSelectedId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showLoadDialog, setShowLoadDialog] = useState(false);
  const [savedLayouts, setSavedLayouts] = useState([]);
  const [saveFormData, setSaveFormData] = useState({
    name: '',
    description: '',
    pdfName: 'document.pdf'
  });

  // Services
  const layoutService = useMemo(() => new LayoutService(), []);
  const pdfService = useMemo(() => new PDFService(), []);

  // Get selected block
  const selectedBlock = useMemo(() => {
    return layout.blocks.find(block => block.id === selectedId) || null;
  }, [layout.blocks, selectedId]);

  // Update selected block
  const handleUpdateBlock = useCallback((updatedBlock) => {
    setLayout(prev => ({
      ...prev,
      blocks: prev.blocks.map(block => 
        block.id === updatedBlock.id ? updatedBlock : block
      ),
      metadata: {
        ...prev.metadata,
        modified: new Date().toISOString()
      }
    }));
  }, []);

  // Delete selected block
  const handleDeleteBlock = useCallback((blockId) => {
    setLayout(prev => ({
      ...prev,
      blocks: prev.blocks.filter(block => block.id !== blockId),
      metadata: {
        ...prev.metadata,
        modified: new Date().toISOString()
      }
    }));
    setSelectedId(null);
  }, []);

  // Show save dialog
  const handleSave = useCallback(() => {
    setSaveFormData({
      name: layout.metadata?.name || 'Untitled Layout',
      description: layout.metadata?.description || '',
      pdfName: layout.metadata?.pdfName || 'document.pdf'
    });
    setShowSaveDialog(true);
  }, [layout.metadata]);

  // Perform save
  const performSave = useCallback(async (formData) => {
    try {
      setIsLoading(true);
      
      const updatedLayout = {
        ...layout,
        metadata: {
          ...layout.metadata,
          name: formData.name,
          description: formData.description,
          pdfName: formData.pdfName,
          modified: new Date().toISOString()
        }
      };
      
      const layoutData = {
        name: formData.name,
        description: formData.description,
        layout: updatedLayout,
        htmlCode: generateHTML(updatedLayout),
        cssCode: generateCSS(updatedLayout),
        version: updatedLayout.metadata?.version || '1.0.0',
        isTemplate: 'user_layout'
      };

      await layoutService.saveLayout(layoutData);
      setLayout(updatedLayout);
      setShowSaveDialog(false);
      alert('Layout saved successfully!');
      
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save layout: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  }, [layout, layoutService]);

  // Load layouts
  const handleLoad = useCallback(async () => {
    try {
      setIsLoading(true);
      const layouts = await layoutService.getLayouts();
      setSavedLayouts(layouts);
      setShowLoadDialog(true);
    } catch (error) {
      console.error('Load error:', error);
      alert('Failed to load layouts: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  }, [layoutService]);

  // Load specific layout
  const handleLoadLayout = useCallback(async (savedLayout) => {
    try {
      const layoutDataStr = typeof savedLayout.layout_data === 'object' ? 
        savedLayout.layout_data.value : savedLayout.layout_data;
      
      const parsedLayout = JSON.parse(layoutDataStr);
      setLayout(parsedLayout);
      setSelectedId(null);
      setShowLoadDialog(false);
      
    } catch (error) {
      console.error('Error loading layout:', error);
      alert('Failed to load layout: ' + error.message);
    }
  }, []);

  // Load template
  const handleLoadTemplate = useCallback((template) => {
    setLayout(template.layout);
    setSelectedId(null);
  }, []);

  // Generate code snippet
  const handleGenerateCodeSnippet = useCallback(() => {
    // This is handled in the toolbar component
  }, []);

  // Preview PDF
  const handlePreviewPDF = useCallback(async () => {
    try {
      setIsLoading(true);
      const pdfBytes = await pdfService.generatePDF(layout);
      
      // Create blob and open in new window
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
      
    } catch (error) {
      console.error('PDF preview error:', error);
      alert('Failed to generate PDF preview: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  }, [layout, pdfService]);

  // Generate HTML
  const generateHTML = useCallback((layoutData) => {
    let html = '<!DOCTYPE html>\n<html lang="en">\n<head>\n';
    html += '  <meta charset="UTF-8">\n';
    html += '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n';
    html += `  <title>${layoutData.metadata?.pdfName || 'PDF Document'}</title>\n`;
    html += '  <link rel="stylesheet" href="styles.css">\n';
    html += '</head>\n<body>\n';
    html += '  <div class="pdf-container">\n';
    
    layoutData.blocks.forEach(block => {
      html += `    <div id="${block.id}" class="element element-${block.type}">\n`;
      
      switch (block.type) {
        case 'heading':
        case 'paragraph':
        case 'label':
          let text = block.text || 'Text';
          if (block.isDynamic && block.dynamicKey) {
            text = `{{${block.dynamicKey}}}`;
          }
          html += `      ${text}\n`;
          break;
        case 'image':
          let imgSrc = block.src || '';
          if (block.isDynamic && block.dynamicKey) {
            imgSrc = `{{${block.dynamicKey}}}`;
          }
          html += `      <img src="${imgSrc}" alt="${block.alt || ''}">\n`;
          break;
        case 'input':
          html += `      ${block.label ? `<label>${block.label}</label>` : ''}\n`;
          let inputValue = block.value || '';
          if (block.isDynamic && block.dynamicKey) {
            inputValue = `{{${block.dynamicKey}}}`;
          }
          html += `      <input type="text" placeholder="${block.placeholder || ''}" value="${inputValue}">\n`;
          break;
        case 'button':
          let buttonValue = block.value || 'Button';
          if (block.isDynamic && block.dynamicKey) {
            buttonValue = `{{${block.dynamicKey}}}`;
          }
          html += `      <button>${buttonValue}</button>\n`;
          break;
        case 'list':
          html += `      <ul>\n`;
          if (block.isDynamic && block.dynamicKey) {
            html += `        <!-- Dynamic list items: {{${block.dynamicKey}}} -->\n`;
          } else {
            (block.items || []).forEach(item => {
              html += `        <li>${item}</li>\n`;
            });
          }
          html += `      </ul>\n`;
          break;
        case 'table':
          html += `      <table>\n`;
          if (block.headers) {
            html += `        <thead><tr>\n`;
            block.headers.forEach(header => {
              html += `          <th>${header}</th>\n`;
            });
            html += `        </tr></thead>\n`;
          }
          html += `        <tbody>\n`;
          if (block.isDynamic && block.dynamicKey) {
            html += `          <!-- Dynamic table data: {{${block.dynamicKey}}} -->\n`;
          } else if (block.data) {
            block.data.forEach(row => {
              html += `          <tr>\n`;
              row.forEach(cell => {
                html += `            <td>${cell}</td>\n`;
              });
              html += `          </tr>\n`;
            });
          }
          html += `        </tbody>\n`;
          html += `      </table>\n`;
          break;
      }
      
      html += '    </div>\n';
    });
    
    html += '  </div>\n</body>\n</html>';
    return html;
  }, []);

  // Generate CSS
  const generateCSS = useCallback((layoutData) => {
    let css = '/* Generated CSS for PDF Layout */\n\n';
    css += '.pdf-container {\n';
    css += '  position: relative;\n';
    css += `  width: ${layoutData.page.size === 'A4' ? '794px' : '816px'};\n`;
    css += `  min-height: ${layoutData.page.size === 'A4' ? '1123px' : '1056px'};\n`;
    css += `  background: ${layoutData.page.background || '#ffffff'};\n`;
    css += '  margin: 0 auto;\n';
    css += '}\n\n';
    
    css += '.element {\n';
    css += '  position: absolute;\n';
    css += '}\n\n';
    
    layoutData.blocks.forEach(block => {
      css += `#${block.id} {\n`;
      css += `  left: ${block.x || 0}px;\n`;
      css += `  top: ${block.y || 0}px;\n`;
      
      if (block.width) css += `  width: ${block.width}px;\n`;
      if (block.height) css += `  height: ${block.height}px;\n`;
      
      // Type-specific styles
      switch (block.type) {
        case 'heading':
        case 'paragraph':
        case 'label':
          if (block.fontSize) css += `  font-size: ${block.fontSize}px;\n`;
          if (block.fontFamily) css += `  font-family: ${block.fontFamily};\n`;
          if (block.fontWeight) css += `  font-weight: ${block.fontWeight};\n`;
          if (block.color) css += `  color: ${block.color};\n`;
          if (block.backgroundColor) css += `  background-color: ${block.backgroundColor};\n`;
          if (block.textAlign) css += `  text-align: ${block.textAlign};\n`;
          break;
        case 'rectangle':
        case 'circle':
          if (block.fill) css += `  background-color: ${block.fill};\n`;
          if (block.stroke) css += `  border-color: ${block.stroke};\n`;
          if (block.strokeWidth) css += `  border-width: ${block.strokeWidth}px;\n`;
          css += '  border-style: solid;\n';
          if (block.type === 'circle') css += '  border-radius: 50%;\n';
          break;
      }
      
      css += '}\n\n';
    });
    
    return css;
  }, []);

  // Export HTML
  const handleExportHTML = useCallback(() => {
    const html = generateHTML(layout);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${layout.metadata?.pdfName?.replace('.pdf', '') || 'layout'}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [layout, generateHTML]);

  // Export CSS
  const handleExportCSS = useCallback(() => {
    const css = generateCSS(layout);
    const blob = new Blob([css], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${layout.metadata?.pdfName?.replace('.pdf', '') || 'layout'}.css`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [layout, generateCSS]);

  return (
    <div className="pdf-builder-app">
      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner">🔄</div>
          <p>Processing...</p>
        </div>
      )}
      
      <div className="app-layout">
        <EnhancedToolbar
          onSave={handleSave}
          onLoad={handleLoad}
          onPreviewPDF={handlePreviewPDF}
          onExportHTML={handleExportHTML}
          onExportCSS={handleExportCSS}
          onLoadTemplate={handleLoadTemplate}
          onGenerateCodeSnippet={handleGenerateCodeSnippet}
          layout={layout}
        />
        
        <Canvas
          layout={layout}
          setLayout={setLayout}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
        />
        
        <PropertiesPanel
          selectedBlock={selectedBlock}
          onUpdateBlock={handleUpdateBlock}
          onDeleteBlock={handleDeleteBlock}
        />
      </div>

      {/* Save Dialog */}
      {showSaveDialog && (
        <div className="modal-overlay" onClick={() => setShowSaveDialog(false)}>
          <div className="modal-content save-dialog" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>💾 Save Layout</h3>
              <button onClick={() => setShowSaveDialog(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Layout Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={saveFormData.name}
                  onChange={(e) => setSaveFormData({...saveFormData, name: e.target.value})}
                  placeholder="Enter layout name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="form-input"
                  value={saveFormData.description}
                  onChange={(e) => setSaveFormData({...saveFormData, description: e.target.value})}
                  placeholder="Enter description (optional)"
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label>PDF File Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={saveFormData.pdfName}
                  onChange={(e) => setSaveFormData({...saveFormData, pdfName: e.target.value})}
                  placeholder="document.pdf"
                  required
                />
                <small>This will be the default filename when generating PDFs. You can use placeholders like: invoice_number.pdf</small>
              </div>
              <div className="form-actions">
                <button 
                  className="btn-secondary" 
                  onClick={() => setShowSaveDialog(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn-primary" 
                  onClick={() => performSave(saveFormData)}
                  disabled={!saveFormData.name || !saveFormData.pdfName}
                >
                  Save Layout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Load Dialog */}
      {showLoadDialog && (
        <div className="modal-overlay" onClick={() => setShowLoadDialog(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>📁 Load Layout</h3>
              <button onClick={() => setShowLoadDialog(false)}>✕</button>
            </div>
            <div className="modal-body">
              {savedLayouts.length === 0 ? (
                <p>No saved layouts found.</p>
              ) : (
                <div className="layouts-grid">
                  {savedLayouts.map(savedLayout => {
                    const name = typeof savedLayout.name === 'object' ? 
                      savedLayout.name.display_value : savedLayout.name;
                    const description = typeof savedLayout.description === 'object' ? 
                      savedLayout.description.display_value : savedLayout.description;
                    
                    return (
                      <div
                        key={savedLayout.sys_id}
                        className="layout-card"
                        onClick={() => handleLoadLayout(savedLayout)}
                      >
                        <h4>{name}</h4>
                        <p>{description || 'No description'}</p>
                        <small>Modified: {new Date(savedLayout.last_modified).toLocaleDateString()}</small>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}