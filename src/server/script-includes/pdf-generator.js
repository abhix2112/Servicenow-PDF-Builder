var PDFGenerator = Class.create();
PDFGenerator.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {
    
    /**
     * Generate PDF with dynamic data
     * Parameters:
     * - sysparm_layout_id: The sys_id of the layout
     * - sysparm_dynamic_data: JSON string of dynamic data
     * - sysparm_pdf_name: Name for the PDF file (optional)
     */
    generatePDF: function() {
        try {
            var layoutId = this.getParameter('sysparm_layout_id');
            var dynamicDataStr = this.getParameter('sysparm_dynamic_data') || '{}';
            var pdfName = this.getParameter('sysparm_pdf_name') || 'document.pdf';
            
            if (!layoutId) {
                return JSON.stringify({
                    success: false,
                    error: 'Layout ID is required'
                });
            }
            
            // Get the layout from database
            var layoutGr = new GlideRecord('x_984044_pdf_build_layout');
            if (!layoutGr.get(layoutId)) {
                return JSON.stringify({
                    success: false,
                    error: 'Layout not found'
                });
            }
            
            var dynamicData = {};
            try {
                dynamicData = JSON.parse(dynamicDataStr);
            } catch (e) {
                return JSON.stringify({
                    success: false,
                    error: 'Invalid dynamic data JSON: ' + e.message
                });
            }
            
            var layoutDataStr = layoutGr.getValue('layout_data');
            var layoutData = JSON.parse(layoutDataStr);
            
            // Process dynamic placeholders
            var processedLayout = this._processDynamicLayout(layoutData, dynamicData);
            
            // Generate HTML and CSS with dynamic data
            var html = this._generateHTML(processedLayout, pdfName);
            var css = this._generateCSS(processedLayout);
            
            // In a real implementation, you would use a PDF generation service here
            // For now, return the processed layout and generated code
            return JSON.stringify({
                success: true,
                data: {
                    processedLayout: processedLayout,
                    html: html,
                    css: css,
                    pdfName: pdfName,
                    message: 'PDF data processed successfully'
                }
            });
            
        } catch (error) {
            gs.error('PDFGenerator.generatePDF error: ' + error.message);
            return JSON.stringify({
                success: false,
                error: 'Server error: ' + error.message
            });
        }
    },
    
    /**
     * Get available layouts for a user
     */
    getLayouts: function() {
        try {
            var layouts = [];
            var gr = new GlideRecord('x_984044_pdf_build_layout');
            gr.addQuery('is_template', '!=', 'system_template');
            gr.orderByDesc('sys_created_on');
            gr.query();
            
            while (gr.next()) {
                layouts.push({
                    sys_id: gr.getUniqueValue(),
                    name: gr.getValue('name'),
                    description: gr.getValue('description'),
                    version: gr.getValue('version'),
                    is_template: gr.getValue('is_template'),
                    last_modified: gr.getValue('last_modified')
                });
            }
            
            return JSON.stringify({
                success: true,
                layouts: layouts
            });
            
        } catch (error) {
            gs.error('PDFGenerator.getLayouts error: ' + error.message);
            return JSON.stringify({
                success: false,
                error: 'Failed to fetch layouts: ' + error.message
            });
        }
    },
    
    /**
     * Get layout details including dynamic props
     */
    getLayoutDetails: function() {
        try {
            var layoutId = this.getParameter('sysparm_layout_id');
            
            if (!layoutId) {
                return JSON.stringify({
                    success: false,
                    error: 'Layout ID is required'
                });
            }
            
            var gr = new GlideRecord('x_984044_pdf_build_layout');
            if (!gr.get(layoutId)) {
                return JSON.stringify({
                    success: false,
                    error: 'Layout not found'
                });
            }
            
            var layoutDataStr = gr.getValue('layout_data');
            var layoutData = JSON.parse(layoutDataStr);
            
            // Extract dynamic properties from layout
            var dynamicProps = this._extractDynamicProps(layoutData);
            
            return JSON.stringify({
                success: true,
                layout: {
                    sys_id: gr.getUniqueValue(),
                    name: gr.getValue('name'),
                    description: gr.getValue('description'),
                    dynamicProps: dynamicProps
                }
            });
            
        } catch (error) {
            gs.error('PDFGenerator.getLayoutDetails error: ' + error.message);
            return JSON.stringify({
                success: false,
                error: 'Failed to get layout details: ' + error.message
            });
        }
    },
    
    /**
     * Process layout with dynamic data
     * @private
     */
    _processDynamicLayout: function(layoutData, dynamicData) {
        var processedLayout = JSON.parse(JSON.stringify(layoutData)); // Deep clone
        
        // Process each block for dynamic content
        for (var i = 0; i < processedLayout.blocks.length; i++) {
            var block = processedLayout.blocks[i];
            
            // Process text blocks
            if ((block.type === 'heading' || block.type === 'paragraph' || block.type === 'label') && block.isDynamic) {
                if (block.dynamicKey && dynamicData.hasOwnProperty(block.dynamicKey)) {
                    block.text = this._replacePlaceholders(block.text, dynamicData);
                }
            }
            
            // Process image blocks
            if (block.type === 'image' && block.isDynamic) {
                if (block.dynamicKey && dynamicData.hasOwnProperty(block.dynamicKey)) {
                    block.src = dynamicData[block.dynamicKey];
                }
            }
            
            // Process form blocks
            if (['input', 'textarea', 'button'].indexOf(block.type) !== -1 && block.isDynamic) {
                if (block.dynamicKey && dynamicData.hasOwnProperty(block.dynamicKey)) {
                    if (block.value) {
                        block.value = this._replacePlaceholders(block.value, dynamicData);
                    }
                    if (block.label) {
                        block.label = this._replacePlaceholders(block.label, dynamicData);
                    }
                }
            }
            
            // Process list blocks
            if (block.type === 'list' && block.isDynamic) {
                if (block.dynamicKey && dynamicData.hasOwnProperty(block.dynamicKey)) {
                    var dynamicItems = dynamicData[block.dynamicKey];
                    if (Array.isArray(dynamicItems)) {
                        block.items = dynamicItems;
                    }
                }
            }
            
            // Process table blocks
            if (block.type === 'table' && block.isDynamic) {
                if (block.dynamicKey && dynamicData.hasOwnProperty(block.dynamicKey)) {
                    var dynamicTableData = dynamicData[block.dynamicKey];
                    if (Array.isArray(dynamicTableData)) {
                        block.data = dynamicTableData;
                    }
                }
            }
        }
        
        return processedLayout;
    },
    
    /**
     * Replace placeholders in text with dynamic data
     * @private
     */
    _replacePlaceholders: function(text, dynamicData) {
        var result = text;
        
        // Replace {{key}} placeholders
        var placeholderRegex = /\{\{([^}]+)\}\}/g;
        var match;
        
        while ((match = placeholderRegex.exec(text)) !== null) {
            var key = match[1].trim();
            if (dynamicData.hasOwnProperty(key)) {
                var value = dynamicData[key];
                // Handle date formatting
                if (key.toLowerCase().indexOf('date') !== -1 && value) {
                    var date = new GlideDateTime();
                    date.setValue(value);
                    value = date.getDisplayValue();
                }
                result = result.replace(match[0], value);
            }
        }
        
        return result;
    },
    
    /**
     * Extract dynamic properties from layout
     * @private
     */
    _extractDynamicProps: function(layoutData) {
        var dynamicProps = {};
        
        for (var i = 0; i < layoutData.blocks.length; i++) {
            var block = layoutData.blocks[i];
            
            if (block.isDynamic && block.dynamicKey) {
                var key = block.dynamicKey;
                
                if (!dynamicProps[key]) {
                    dynamicProps[key] = {
                        type: this._inferPropType(block),
                        description: 'Dynamic property for ' + block.type + ' element',
                        required: true,
                        usedIn: []
                    };
                }
                
                dynamicProps[key].usedIn.push({
                    blockId: block.id,
                    blockType: block.type,
                    field: this._getBlockDynamicField(block)
                });
            }
        }
        
        return dynamicProps;
    },
    
    /**
     * Infer property type from block
     * @private
     */
    _inferPropType: function(block) {
        switch (block.type) {
            case 'list':
            case 'table':
                return 'array';
            case 'image':
                return 'string'; // URL
            default:
                return 'string';
        }
    },
    
    /**
     * Get the dynamic field name for a block
     * @private
     */
    _getBlockDynamicField: function(block) {
        switch (block.type) {
            case 'heading':
            case 'paragraph':
            case 'label':
                return 'text';
            case 'image':
                return 'src';
            case 'input':
            case 'textarea':
            case 'button':
                return 'value';
            case 'list':
                return 'items';
            case 'table':
                return 'data';
            default:
                return 'value';
        }
    },
    
    /**
     * Generate HTML with processed layout
     * @private
     */
    _generateHTML: function(layoutData, pdfName) {
        var html = '<!DOCTYPE html>\n<html lang="en">\n<head>\n';
        html += '  <meta charset="UTF-8">\n';
        html += '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n';
        html += '  <title>' + (pdfName || 'PDF Document') + '</title>\n';
        html += '  <link rel="stylesheet" href="styles.css">\n';
        html += '</head>\n<body>\n';
        html += '  <div class="pdf-container">\n';
        
        for (var i = 0; i < layoutData.blocks.length; i++) {
            var block = layoutData.blocks[i];
            html += '    <div id="' + block.id + '" class="element element-' + block.type + '">\n';
            
            switch (block.type) {
                case 'heading':
                case 'paragraph':
                case 'label':
                    html += '      ' + (block.text || 'Text') + '\n';
                    break;
                case 'image':
                    html += '      <img src="' + (block.src || '') + '" alt="' + (block.alt || '') + '">\n';
                    break;
                case 'input':
                    if (block.label) html += '      <label>' + block.label + '</label>\n';
                    html += '      <input type="text" placeholder="' + (block.placeholder || '') + '" value="' + (block.value || '') + '">\n';
                    break;
                case 'button':
                    html += '      <button>' + (block.value || 'Button') + '</button>\n';
                    break;
                case 'list':
                    html += '      <ul>\n';
                    if (block.items) {
                        for (var j = 0; j < block.items.length; j++) {
                            html += '        <li>' + block.items[j] + '</li>\n';
                        }
                    }
                    html += '      </ul>\n';
                    break;
                case 'table':
                    html += '      <table>\n';
                    if (block.headers) {
                        html += '        <thead><tr>\n';
                        for (var h = 0; h < block.headers.length; h++) {
                            html += '          <th>' + block.headers[h] + '</th>\n';
                        }
                        html += '        </tr></thead>\n';
                    }
                    if (block.data) {
                        html += '        <tbody>\n';
                        for (var r = 0; r < block.data.length; r++) {
                            html += '          <tr>\n';
                            for (var c = 0; c < block.data[r].length; c++) {
                                html += '            <td>' + block.data[r][c] + '</td>\n';
                            }
                            html += '          </tr>\n';
                        }
                        html += '        </tbody>\n';
                    }
                    html += '      </table>\n';
                    break;
            }
            
            html += '    </div>\n';
        }
        
        html += '  </div>\n</body>\n</html>';
        return html;
    },
    
    /**
     * Generate CSS for processed layout
     * @private
     */
    _generateCSS: function(layoutData) {
        var css = '/* Generated CSS for PDF Layout */\n\n';
        css += '.pdf-container {\n';
        css += '  position: relative;\n';
        css += '  width: ' + (layoutData.page.size === 'A4' ? '794px' : '816px') + ';\n';
        css += '  min-height: ' + (layoutData.page.size === 'A4' ? '1123px' : '1056px') + ';\n';
        css += '  background: ' + (layoutData.page.background || '#ffffff') + ';\n';
        css += '  margin: 0 auto;\n';
        css += '}\n\n';
        
        css += '.element {\n';
        css += '  position: absolute;\n';
        css += '}\n\n';
        
        for (var i = 0; i < layoutData.blocks.length; i++) {
            var block = layoutData.blocks[i];
            css += '#' + block.id + ' {\n';
            css += '  left: ' + (block.x || 0) + 'px;\n';
            css += '  top: ' + (block.y || 0) + 'px;\n';
            
            if (block.width) css += '  width: ' + block.width + 'px;\n';
            if (block.height) css += '  height: ' + block.height + 'px;\n';
            
            // Type-specific styles
            switch (block.type) {
                case 'heading':
                case 'paragraph':
                case 'label':
                    if (block.fontSize) css += '  font-size: ' + block.fontSize + 'px;\n';
                    if (block.fontFamily) css += '  font-family: ' + block.fontFamily + ';\n';
                    if (block.fontWeight) css += '  font-weight: ' + block.fontWeight + ';\n';
                    if (block.color) css += '  color: ' + block.color + ';\n';
                    if (block.backgroundColor) css += '  background-color: ' + block.backgroundColor + ';\n';
                    if (block.textAlign) css += '  text-align: ' + block.textAlign + ';\n';
                    break;
                case 'rectangle':
                case 'circle':
                    if (block.fill) css += '  background-color: ' + block.fill + ';\n';
                    if (block.stroke) css += '  border-color: ' + block.stroke + ';\n';
                    if (block.strokeWidth) css += '  border-width: ' + block.strokeWidth + 'px;\n';
                    css += '  border-style: solid;\n';
                    if (block.type === 'circle') css += '  border-radius: 50%;\n';
                    break;
            }
            
            css += '}\n\n';
        }
        
        return css;
    },
    
    type: 'PDFGenerator'
});