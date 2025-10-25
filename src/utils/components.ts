import { ComponentCategory } from './schema.ts';

export const componentCategories: ComponentCategory[] = [
  {
    id: 'text',
    name: 'Text Elements',
    icon: '📝',
    components: [
      {
        type: 'heading',
        label: 'Heading',
        icon: '📰',
        category: 'text',
        defaultProps: {
          type: 'heading',
          text: 'Heading',
          fontSize: 24,
          fontWeight: 'bold',
          width: 300,
          height: 40,
          fontFamily: 'Arial',
          color: '#000000'
        }
      },
      {
        type: 'paragraph',
        label: 'Paragraph',
        icon: '📄',
        category: 'text',
        defaultProps: {
          type: 'paragraph',
          text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
          fontSize: 14,
          width: 400,
          height: 60,
          fontFamily: 'Arial',
          color: '#000000',
          lineHeight: 1.5
        }
      },
      {
        type: 'label',
        label: 'Label',
        icon: '🏷️',
        category: 'text',
        defaultProps: {
          type: 'label',
          text: 'Label:',
          fontSize: 12,
          width: 100,
          height: 20,
          fontFamily: 'Arial',
          color: '#333333',
          fontWeight: '500'
        }
      }
    ]
  },
  {
    id: 'shapes',
    name: 'Shapes & Lines',
    icon: '⬛',
    components: [
      {
        type: 'rectangle',
        label: 'Rectangle',
        icon: '▭',
        category: 'shapes',
        defaultProps: {
          type: 'rectangle',
          width: 200,
          height: 100,
          fill: '#f0f0f0',
          stroke: '#333333',
          strokeWidth: 1
        }
      },
      {
        type: 'circle',
        label: 'Circle',
        icon: '●',
        category: 'shapes',
        defaultProps: {
          type: 'circle',
          width: 100,
          height: 100,
          fill: '#f0f0f0',
          stroke: '#333333',
          strokeWidth: 1
        }
      },
      {
        type: 'line',
        label: 'Line',
        icon: '─',
        category: 'shapes',
        defaultProps: {
          type: 'line',
          x1: 0,
          y1: 0,
          x2: 200,
          y2: 0,
          stroke: '#000000',
          strokeWidth: 2
        }
      }
    ]
  },
  {
    id: 'forms',
    name: 'Form Elements',
    icon: '📋',
    components: [
      {
        type: 'input',
        label: 'Text Input',
        icon: '📝',
        category: 'forms',
        defaultProps: {
          type: 'input',
          width: 200,
          height: 30,
          placeholder: 'Enter text...',
          label: 'Input Field'
        }
      },
      {
        type: 'textarea',
        label: 'Text Area',
        icon: '📄',
        category: 'forms',
        defaultProps: {
          type: 'textarea',
          width: 300,
          height: 100,
          placeholder: 'Enter description...',
          label: 'Description'
        }
      },
      {
        type: 'checkbox',
        label: 'Checkbox',
        icon: '☑️',
        category: 'forms',
        defaultProps: {
          type: 'checkbox',
          width: 150,
          height: 25,
          label: 'Check this option'
        }
      },
      {
        type: 'radio',
        label: 'Radio Button',
        icon: '🔘',
        category: 'forms',
        defaultProps: {
          type: 'radio',
          width: 150,
          height: 25,
          label: 'Select option',
          options: [
            { value: 'option1', label: 'Option 1' },
            { value: 'option2', label: 'Option 2' }
          ]
        }
      },
      {
        type: 'select',
        label: 'Dropdown',
        icon: '📋',
        category: 'forms',
        defaultProps: {
          type: 'select',
          width: 200,
          height: 30,
          label: 'Select Option',
          options: [
            { value: 'option1', label: 'Option 1' },
            { value: 'option2', label: 'Option 2' },
            { value: 'option3', label: 'Option 3' }
          ]
        }
      },
      {
        type: 'button',
        label: 'Button',
        icon: '🔲',
        category: 'forms',
        defaultProps: {
          type: 'button',
          width: 120,
          height: 35,
          value: 'Click Me',
          style: {
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: 4
          }
        }
      }
    ]
  },
  {
    id: 'layout',
    name: 'Layout & Structure',
    icon: '📐',
    components: [
      {
        type: 'container',
        label: 'Container',
        icon: '📦',
        category: 'layout',
        defaultProps: {
          type: 'container',
          width: 400,
          height: 200,
          backgroundColor: '#f8f9fa',
          border: '1px solid #dee2e6',
          padding: 20,
          borderRadius: 4
        }
      },
      {
        type: 'row',
        label: 'Horizontal Row',
        icon: '↔️',
        category: 'layout',
        defaultProps: {
          type: 'row',
          width: 500,
          height: 100,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#f8f9fa',
          border: '1px dashed #adb5bd',
          padding: 10,
          gap: 10
        }
      },
      {
        type: 'column',
        label: 'Vertical Column',
        icon: '↕️',
        category: 'layout',
        defaultProps: {
          type: 'column',
          width: 200,
          height: 300,
          flexDirection: 'column',
          justifyContent: 'flex-start',
          alignItems: 'stretch',
          backgroundColor: '#f8f9fa',
          border: '1px dashed #adb5bd',
          padding: 10,
          gap: 10
        }
      }
    ]
  },
  {
    id: 'data',
    name: 'Data & Tables',
    icon: '📊',
    components: [
      {
        type: 'table',
        label: 'Table',
        icon: '📋',
        category: 'data',
        defaultProps: {
          type: 'table',
          width: 400,
          height: 200,
          rows: 3,
          columns: 3,
          headers: ['Column 1', 'Column 2', 'Column 3'],
          data: [
            ['Row 1, Col 1', 'Row 1, Col 2', 'Row 1, Col 3'],
            ['Row 2, Col 1', 'Row 2, Col 2', 'Row 2, Col 3']
          ],
          borderStyle: '1px solid #dee2e6',
          alternateRowColor: true
        }
      },
      {
        type: 'list',
        label: 'List',
        icon: '📝',
        category: 'data',
        defaultProps: {
          type: 'list',
          width: 300,
          height: 150,
          items: ['Item 1', 'Item 2', 'Item 3', 'Item 4'],
          listType: 'bullet',
          itemSpacing: 5
        }
      }
    ]
  },
  {
    id: 'media',
    name: 'Media & Images',
    icon: '🖼️',
    components: [
      {
        type: 'image',
        label: 'Image',
        icon: '🖼️',
        category: 'media',
        defaultProps: {
          type: 'image',
          width: 200,
          height: 150,
          src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZTwvdGV4dD48L3N2Zz4=',
          alt: 'Image placeholder'
        }
      }
    ]
  }
];

export const getComponentsByCategory = (categoryId: string) => {
  return componentCategories.find(cat => cat.id === categoryId)?.components || [];
};

export const getAllComponents = () => {
  return componentCategories.flatMap(cat => cat.components);
};

export const getComponentByType = (type: string) => {
  return getAllComponents().find(comp => comp.type === type);
};