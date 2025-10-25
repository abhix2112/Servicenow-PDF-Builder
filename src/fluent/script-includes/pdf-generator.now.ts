import '@servicenow/sdk/global';
import { ScriptInclude } from '@servicenow/sdk/core';

export const PDFGenerator = ScriptInclude({
    $id: Now.ID['PDFGenerator'],
    name: 'PDFGenerator',
    script: Now.include('../../server/script-includes/pdf-generator.js'),
    description: 'PDF Generator API for dynamic PDF creation with layouts',
    apiName: 'x_984044_pdf_build.PDFGenerator',
    callerAccess: 'tracking',
    clientCallable: true,
    mobileCallable: true,
    sandboxCallable: true,
    accessibleFrom: 'public',
    active: true,
});