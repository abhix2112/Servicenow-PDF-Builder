import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import pdfBuilderPage from '../../client/index.html';

export const pdf_builder_page = UiPage({
  $id: Now.ID['pdf-builder-page'],
  endpoint: 'x_984044_pdf_build_pdf_builder.do',
  description: 'PDF Builder drag and drop interface with React',
  category: 'general',
  html: pdfBuilderPage,
  direct: true
});