import { PDFTemplate } from './schema.ts';

export const pdfTemplates: PDFTemplate[] = [
  {
    id: 'invoice_template',
    name: 'Invoice Template',
    description: 'Professional invoice template with dynamic customer data',
    category: 'Business',
    layout: {
      page: { 
        size: "A4", 
        orientation: "portrait", 
        margin: { top: 20, right: 20, bottom: 20, left: 20 },
        background: '#ffffff'
      },
      blocks: [
        {
          id: 'company_name',
          type: 'heading',
          x: 50,
          y: 50,
          text: '{{company_name}}',
          fontSize: 28,
          fontWeight: 'bold',
          color: '#2c3e50',
          isDynamic: true,
          dynamicKey: 'company_name'
        },
        {
          id: 'invoice_title',
          type: 'heading',
          x: 450,
          y: 50,
          text: 'INVOICE',
          fontSize: 32,
          fontWeight: 'bold',
          color: '#e74c3c',
          textAlign: 'right'
        },
        {
          id: 'invoice_number',
          type: 'paragraph',
          x: 450,
          y: 100,
          text: 'Invoice #{{invoice_number}}',
          fontSize: 14,
          textAlign: 'right',
          isDynamic: true,
          dynamicKey: 'invoice_number'
        },
        {
          id: 'invoice_date',
          type: 'paragraph',
          x: 450,
          y: 120,
          text: 'Date: {{invoice_date}}',
          fontSize: 14,
          textAlign: 'right',
          isDynamic: true,
          dynamicKey: 'invoice_date'
        },
        {
          id: 'bill_to_label',
          type: 'label',
          x: 50,
          y: 150,
          text: 'BILL TO:',
          fontSize: 12,
          fontWeight: 'bold',
          color: '#7f8c8d'
        },
        {
          id: 'customer_name',
          type: 'paragraph',
          x: 50,
          y: 170,
          text: '{{customer_name}}',
          fontSize: 14,
          fontWeight: 'bold',
          isDynamic: true,
          dynamicKey: 'customer_name'
        },
        {
          id: 'customer_address',
          type: 'paragraph',
          x: 50,
          y: 190,
          text: '{{customer_address}}',
          fontSize: 12,
          width: 200,
          height: 60,
          lineHeight: 1.5,
          isDynamic: true,
          dynamicKey: 'customer_address'
        },
        {
          id: 'items_table',
          type: 'table',
          x: 50,
          y: 280,
          width: 500,
          height: 200,
          headers: ['Item', 'Quantity', 'Price', 'Total'],
          data: [
            ['Sample Item 1', '1', '$100.00', '$100.00'],
            ['Sample Item 2', '2', '$50.00', '$100.00']
          ],
          borderStyle: '1px solid #bdc3c7',
          alternateRowColor: true,
          isDynamic: true,
          dynamicKey: 'invoice_items'
        },
        {
          id: 'total_label',
          type: 'label',
          x: 400,
          y: 520,
          text: 'TOTAL: {{total_amount}}',
          fontSize: 18,
          fontWeight: 'bold',
          color: '#e74c3c',
          textAlign: 'right',
          isDynamic: true,
          dynamicKey: 'total_amount'
        }
      ],
      metadata: {
        name: 'Invoice Template',
        description: 'Professional invoice template',
        pdfName: 'invoice_{{invoice_number}}.pdf'
      },
      dynamicProps: {
        company_name: { type: 'string', required: true, description: 'Company name' },
        invoice_number: { type: 'string', required: true, description: 'Invoice number' },
        invoice_date: { type: 'date', required: true, description: 'Invoice date' },
        customer_name: { type: 'string', required: true, description: 'Customer name' },
        customer_address: { type: 'string', required: true, description: 'Customer address' },
        invoice_items: { type: 'array', required: true, description: 'Array of invoice items' },
        total_amount: { type: 'string', required: true, description: 'Total amount' }
      }
    }
  },
  {
    id: 'certificate_template',
    name: 'Certificate Template',
    description: 'Achievement certificate with dynamic recipient information',
    category: 'Certificates',
    layout: {
      page: { 
        size: "A4", 
        orientation: "landscape", 
        margin: { top: 40, right: 40, bottom: 40, left: 40 },
        background: '#ffffff'
      },
      blocks: [
        {
          id: 'border',
          type: 'rectangle',
          x: 20,
          y: 20,
          width: 800,
          height: 540,
          fill: 'transparent',
          stroke: '#d4af37',
          strokeWidth: 8
        },
        {
          id: 'inner_border',
          type: 'rectangle',
          x: 40,
          y: 40,
          width: 760,
          height: 500,
          fill: 'transparent',
          stroke: '#d4af37',
          strokeWidth: 2
        },
        {
          id: 'certificate_title',
          type: 'heading',
          x: 420,
          y: 100,
          text: 'CERTIFICATE OF ACHIEVEMENT',
          fontSize: 32,
          fontWeight: 'bold',
          color: '#d4af37',
          textAlign: 'center',
          width: 600
        },
        {
          id: 'presented_to',
          type: 'paragraph',
          x: 420,
          y: 180,
          text: 'This is to certify that',
          fontSize: 18,
          textAlign: 'center',
          color: '#2c3e50'
        },
        {
          id: 'recipient_name',
          type: 'heading',
          x: 420,
          y: 220,
          text: '{{recipient_name}}',
          fontSize: 40,
          fontWeight: 'bold',
          color: '#2c3e50',
          textAlign: 'center',
          textDecoration: 'underline',
          isDynamic: true,
          dynamicKey: 'recipient_name'
        },
        {
          id: 'achievement_text',
          type: 'paragraph',
          x: 420,
          y: 300,
          text: 'has successfully completed {{course_name}} on {{completion_date}}',
          fontSize: 16,
          textAlign: 'center',
          color: '#2c3e50',
          width: 400,
          isDynamic: true,
          dynamicKey: 'achievement_text'
        },
        {
          id: 'signature_line',
          type: 'line',
          x1: 200,
          y1: 450,
          x2: 350,
          y2: 450,
          stroke: '#2c3e50',
          strokeWidth: 2
        },
        {
          id: 'signature_label',
          type: 'paragraph',
          x: 275,
          y: 460,
          text: 'Authorized Signature',
          fontSize: 12,
          textAlign: 'center',
          color: '#7f8c8d'
        },
        {
          id: 'date_line',
          type: 'line',
          x1: 500,
          y1: 450,
          x2: 650,
          y2: 450,
          stroke: '#2c3e50',
          strokeWidth: 2
        },
        {
          id: 'date_label',
          type: 'paragraph',
          x: 575,
          y: 460,
          text: '{{completion_date}}',
          fontSize: 12,
          textAlign: 'center',
          color: '#7f8c8d',
          isDynamic: true,
          dynamicKey: 'completion_date'
        }
      ],
      metadata: {
        name: 'Certificate Template',
        description: 'Achievement certificate template',
        pdfName: 'certificate_{{recipient_name}}.pdf'
      },
      dynamicProps: {
        recipient_name: { type: 'string', required: true, description: 'Recipient name' },
        course_name: { type: 'string', required: true, description: 'Course or achievement name' },
        completion_date: { type: 'date', required: true, description: 'Completion date' },
        achievement_text: { type: 'string', required: false, description: 'Custom achievement text' }
      }
    }
  },
  {
    id: 'report_template',
    name: 'Business Report',
    description: 'Professional business report template with charts and data',
    category: 'Reports',
    layout: {
      page: { 
        size: "A4", 
        orientation: "portrait", 
        margin: { top: 30, right: 30, bottom: 30, left: 30 },
        background: '#ffffff'
      },
      blocks: [
        {
          id: 'report_header',
          type: 'container',
          x: 0,
          y: 0,
          width: 734,
          height: 80,
          backgroundColor: '#34495e',
          padding: 20
        },
        {
          id: 'report_title',
          type: 'heading',
          x: 20,
          y: 30,
          text: '{{report_title}}',
          fontSize: 24,
          fontWeight: 'bold',
          color: '#ffffff',
          isDynamic: true,
          dynamicKey: 'report_title'
        },
        {
          id: 'report_date',
          type: 'paragraph',
          x: 500,
          y: 35,
          text: '{{report_date}}',
          fontSize: 14,
          color: '#ecf0f1',
          textAlign: 'right',
          isDynamic: true,
          dynamicKey: 'report_date'
        },
        {
          id: 'summary_label',
          type: 'heading',
          x: 50,
          y: 120,
          text: 'Executive Summary',
          fontSize: 18,
          fontWeight: 'bold',
          color: '#2c3e50'
        },
        {
          id: 'summary_content',
          type: 'paragraph',
          x: 50,
          y: 150,
          text: '{{summary_content}}',
          fontSize: 12,
          width: 650,
          height: 100,
          lineHeight: 1.6,
          color: '#34495e',
          isDynamic: true,
          dynamicKey: 'summary_content'
        },
        {
          id: 'metrics_label',
          type: 'heading',
          x: 50,
          y: 280,
          text: 'Key Metrics',
          fontSize: 18,
          fontWeight: 'bold',
          color: '#2c3e50'
        },
        {
          id: 'metrics_table',
          type: 'table',
          x: 50,
          y: 310,
          width: 650,
          height: 150,
          headers: ['Metric', 'Current', 'Previous', 'Change'],
          data: [
            ['Revenue', '$100,000', '$90,000', '+11%'],
            ['Customers', '1,250', '1,100', '+14%'],
            ['Growth Rate', '15%', '12%', '+3%']
          ],
          borderStyle: '1px solid #bdc3c7',
          alternateRowColor: true,
          isDynamic: true,
          dynamicKey: 'metrics_data'
        },
        {
          id: 'recommendations_label',
          type: 'heading',
          x: 50,
          y: 500,
          text: 'Recommendations',
          fontSize: 18,
          fontWeight: 'bold',
          color: '#2c3e50'
        },
        {
          id: 'recommendations_list',
          type: 'list',
          x: 50,
          y: 530,
          width: 650,
          items: [
            'Increase marketing budget by 20%',
            'Focus on customer retention programs',
            'Expand into new market segments'
          ],
          listType: 'bullet',
          isDynamic: true,
          dynamicKey: 'recommendations'
        }
      ],
      metadata: {
        name: 'Business Report Template',
        description: 'Comprehensive business report template',
        pdfName: 'report_{{report_date}}.pdf'
      },
      dynamicProps: {
        report_title: { type: 'string', required: true, description: 'Report title' },
        report_date: { type: 'date', required: true, description: 'Report date' },
        summary_content: { type: 'string', required: true, description: 'Executive summary text' },
        metrics_data: { type: 'array', required: true, description: 'Metrics table data' },
        recommendations: { type: 'array', required: true, description: 'List of recommendations' }
      }
    }
  }
];

export const getTemplateById = (id: string) => {
  return pdfTemplates.find(template => template.id === id);
};

export const getTemplatesByCategory = (category: string) => {
  return pdfTemplates.filter(template => template.category === category);
};

export const getAllTemplateCategories = () => {
  const categories = new Set(pdfTemplates.map(template => template.category));
  return Array.from(categories);
};