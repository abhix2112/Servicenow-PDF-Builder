export type PageSpec = {
  size: "A4" | "Letter" | "Legal" | "Custom";
  orientation: "portrait" | "landscape";
  margin: { top: number; right: number; bottom: number; left: number };
  background?: string;
  customWidth?: number;
  customHeight?: number;
};

export type TextBlock = {
  id: string;
  type: "heading" | "paragraph" | "label";
  x: number;
  y: number;
  width?: number;
  height?: number;
  text: string;
  fontSize: number;
  fontFamily?: string;
  fontWeight?: "normal" | "bold" | "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900";
  fontStyle?: "normal" | "italic";
  textAlign?: "left" | "center" | "right" | "justify";
  color?: string;
  backgroundColor?: string;
  padding?: number;
  border?: string;
  borderRadius?: number;
  lineHeight?: number;
  letterSpacing?: number;
  textDecoration?: "none" | "underline" | "line-through";
  isDynamic?: boolean;
  dynamicKey?: string; // For dynamic placeholders like {{username}}
};

export type ShapeBlock = {
  id: string;
  type: "rectangle" | "circle" | "line";
  x: number;
  y: number;
  width?: number;
  height?: number;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  borderRadius?: number;
  opacity?: number;
};

export type ImageBlock = {
  id: string;
  type: "image";
  x: number;
  y: number;
  width: number;
  height: number;
  src: string;
  alt?: string;
  opacity?: number;
  border?: string;
  borderRadius?: number;
  isDynamic?: boolean;
  dynamicKey?: string; // For dynamic image URLs
};

export type FormBlock = {
  id: string;
  type: "input" | "textarea" | "checkbox" | "radio" | "select" | "button";
  x: number;
  y: number;
  width: number;
  height?: number;
  label?: string;
  placeholder?: string;
  value?: string;
  options?: Array<{ value: string; label: string }>;
  required?: boolean;
  disabled?: boolean;
  style?: any;
  isDynamic?: boolean;
  dynamicKey?: string;
};

export type LayoutBlock = {
  id: string;
  type: "container" | "column" | "row";
  x: number;
  y: number;
  width: number;
  height: number;
  children?: string[]; // IDs of child blocks
  backgroundColor?: string;
  padding?: number;
  margin?: number;
  border?: string;
  borderRadius?: number;
  flexDirection?: "row" | "column";
  justifyContent?: "flex-start" | "center" | "flex-end" | "space-between" | "space-around";
  alignItems?: "flex-start" | "center" | "flex-end" | "stretch";
  gap?: number;
};

export type TableBlock = {
  id: string;
  type: "table";
  x: number;
  y: number;
  width: number;
  height?: number;
  rows: number;
  columns: number;
  headers?: string[];
  data?: string[][];
  headerStyle?: any;
  cellStyle?: any;
  borderStyle?: string;
  alternateRowColor?: boolean;
  isDynamic?: boolean;
  dynamicKey?: string; // For dynamic table data
};

export type ListBlock = {
  id: string;
  type: "list";
  x: number;
  y: number;
  width: number;
  height?: number;
  items: string[];
  listType: "bullet" | "numbered" | "none";
  itemSpacing?: number;
  bulletStyle?: string;
  isDynamic?: boolean;
  dynamicKey?: string; // For dynamic list items
};

export type Block = 
  | TextBlock 
  | ShapeBlock 
  | ImageBlock 
  | FormBlock 
  | LayoutBlock 
  | TableBlock 
  | ListBlock;

export type ComponentCategory = {
  id: string;
  name: string;
  icon: string;
  components: ComponentType[];
};

export type ComponentType = {
  type: string;
  label: string;
  icon: string;
  defaultProps: Partial<Block>;
  category: string;
};

export type Layout = { 
  page: PageSpec; 
  blocks: Block[];
  metadata?: {
    name?: string;
    description?: string;
    version?: string;
    author?: string;
    created?: string;
    modified?: string;
    pdfName?: string; // Name for generated PDF
  };
  dynamicProps?: {
    [key: string]: {
      type: 'string' | 'number' | 'boolean' | 'date' | 'array' | 'object';
      description?: string;
      defaultValue?: any;
      required?: boolean;
    };
  };
};

export type SavedLayout = {
  sys_id: string;
  name: string;
  description: string;
  layout_data: string;
  html_code: string;
  css_code: string;
  created_by: string;
  last_modified: string;
  version: string;
  is_template: "user_layout" | "system_template" | "shared_template";
};

export type PDFTemplate = {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail?: string;
  layout: Layout;
};

export type DynamicDataProps = {
  [key: string]: any;
};