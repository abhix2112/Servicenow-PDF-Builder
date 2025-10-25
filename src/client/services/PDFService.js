import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export class PDFService {
  constructor() {
    this.fontMap = new Map();
  }

  async generatePDF(layout) {
    try {
      // Create a new PDF document
      const pdfDoc = await PDFDocument.create();
      
      // Calculate page size
      const pageSize = this.getPageSize(layout.page);
      const page = pdfDoc.addPage(pageSize);
      
      // Load fonts
      await this.loadFonts(pdfDoc);
      
      // Draw all blocks
      for (const block of layout.blocks) {
        await this.drawBlock(page, block, pageSize);
      }
      
      // Serialize the PDF
      const pdfBytes = await pdfDoc.save();
      return pdfBytes;
    } catch (error) {
      console.error('Error generating PDF:', error);
      throw new Error(`PDF generation failed: ${error.message}`);
    }
  }

  async loadFonts(pdfDoc) {
    // Load standard fonts
    this.fontMap.set('Helvetica', await pdfDoc.embedFont(StandardFonts.Helvetica));
    this.fontMap.set('Helvetica-Bold', await pdfDoc.embedFont(StandardFonts.HelveticaBold));
    this.fontMap.set('Times-Roman', await pdfDoc.embedFont(StandardFonts.TimesRoman));
    this.fontMap.set('Times-Bold', await pdfDoc.embedFont(StandardFonts.TimesRomanBold));
    this.fontMap.set('Courier', await pdfDoc.embedFont(StandardFonts.Courier));
  }

  getPageSize(pageSpec) {
    const { size, orientation, customWidth, customHeight } = pageSpec;
    
    let width, height;
    
    switch (size) {
      case 'A4':
        width = 595; height = 842;
        break;
      case 'Letter':
        width = 612; height = 792;
        break;
      case 'Legal':
        width = 612; height = 1008;
        break;
      case 'Custom':
        width = customWidth || 612;
        height = customHeight || 792;
        break;
      default:
        width = 595; height = 842;
    }
    
    if (orientation === 'landscape') {
      [width, height] = [height, width];
    }
    
    return [width, height];
  }

  async drawBlock(page, block, pageSize) {
    const [pageWidth, pageHeight] = pageSize;
    
    // Convert coordinates (PDF coordinates start from bottom-left)
    const x = block.x || 0;
    const y = pageHeight - (block.y || 0) - (block.height || 0);
    
    switch (block.type) {
      case 'heading':
      case 'paragraph':
      case 'label':
        this.drawText(page, block, x, y);
        break;
      case 'rectangle':
        this.drawRectangle(page, block, x, y);
        break;
      case 'circle':
        this.drawCircle(page, block, x, y);
        break;
      case 'line':
        this.drawLine(page, block, pageHeight);
        break;
      case 'image':
        await this.drawImage(page, block, x, y);
        break;
      // Add more block types as needed
    }
  }

  drawText(page, block, x, y) {
    const font = this.getFont(block.fontFamily, block.fontWeight);
    const fontSize = block.fontSize || 12;
    const color = this.parseColor(block.color || '#000000');
    
    page.drawText(block.text || '', {
      x: x,
      y: y,
      size: fontSize,
      font: font,
      color: color,
    });
  }

  drawRectangle(page, block, x, y) {
    const width = block.width || 100;
    const height = block.height || 100;
    const fillColor = this.parseColor(block.fill || '#transparent');
    const strokeColor = this.parseColor(block.stroke || '#000000');
    const strokeWidth = block.strokeWidth || 1;
    
    if (block.fill && block.fill !== 'transparent') {
      page.drawRectangle({
        x: x,
        y: y,
        width: width,
        height: height,
        color: fillColor,
      });
    }
    
    if (strokeWidth > 0) {
      page.drawRectangle({
        x: x,
        y: y,
        width: width,
        height: height,
        borderColor: strokeColor,
        borderWidth: strokeWidth,
      });
    }
  }

  drawCircle(page, block, x, y) {
    const radius = (block.width || 50) / 2;
    const centerX = x + radius;
    const centerY = y + radius;
    const fillColor = this.parseColor(block.fill || 'transparent');
    const strokeColor = this.parseColor(block.stroke || '#000000');
    const strokeWidth = block.strokeWidth || 1;
    
    if (block.fill && block.fill !== 'transparent') {
      page.drawCircle({
        x: centerX,
        y: centerY,
        size: radius,
        color: fillColor,
      });
    }
    
    if (strokeWidth > 0) {
      page.drawCircle({
        x: centerX,
        y: centerY,
        size: radius,
        borderColor: strokeColor,
        borderWidth: strokeWidth,
      });
    }
  }

  drawLine(page, block, pageHeight) {
    const x1 = block.x1 || 0;
    const y1 = pageHeight - (block.y1 || 0);
    const x2 = block.x2 || 100;
    const y2 = pageHeight - (block.y2 || 0);
    const strokeColor = this.parseColor(block.stroke || '#000000');
    const strokeWidth = block.strokeWidth || 1;
    
    page.drawLine({
      start: { x: x1, y: y1 },
      end: { x: x2, y: y2 },
      thickness: strokeWidth,
      color: strokeColor,
    });
  }

  async drawImage(page, block, x, y) {
    // Note: Image handling in PDF-lib requires embedding images
    // This is a simplified version - full implementation would need proper image handling
    try {
      if (block.src && block.src.startsWith('data:image/')) {
        // Handle data URLs - this is a basic implementation
        console.log('Image rendering in PDF preview - full implementation needed for data URLs');
      }
    } catch (error) {
      console.error('Error drawing image:', error);
    }
  }

  getFont(fontFamily = 'Arial', fontWeight = 'normal') {
    // Map common font names to PDF standard fonts
    let fontKey = 'Helvetica';
    
    if (fontFamily.toLowerCase().includes('times')) {
      fontKey = fontWeight === 'bold' ? 'Times-Bold' : 'Times-Roman';
    } else if (fontFamily.toLowerCase().includes('courier')) {
      fontKey = 'Courier';
    } else {
      fontKey = fontWeight === 'bold' ? 'Helvetica-Bold' : 'Helvetica';
    }
    
    return this.fontMap.get(fontKey) || this.fontMap.get('Helvetica');
  }

  parseColor(colorString) {
    // Parse hex colors to RGB
    if (colorString.startsWith('#')) {
      const hex = colorString.slice(1);
      const r = parseInt(hex.slice(0, 2), 16) / 255;
      const g = parseInt(hex.slice(2, 4), 16) / 255;
      const b = parseInt(hex.slice(4, 6), 16) / 255;
      return rgb(r, g, b);
    }
    
    // Default to black
    return rgb(0, 0, 0);
  }

  downloadPDF(pdfBytes, filename = 'document.pdf') {
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}