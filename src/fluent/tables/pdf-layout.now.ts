import '@servicenow/sdk/global';
import { Table, StringColumn, ScriptColumn, DateTimeColumn, ReferenceColumn } from '@servicenow/sdk/core';

export const x_984044_pdf_build_layout = Table({
  name: 'x_984044_pdf_build_layout',
  label: 'PDF Builder Layout',
  schema: {
    name: StringColumn({ 
      label: 'Layout Name', 
      maxLength: 100,
      mandatory: true 
    }),
    description: StringColumn({ 
      label: 'Description', 
      maxLength: 500 
    }),
    layout_data: ScriptColumn({ 
      label: 'Layout JSON Data',
      maxLength: 8000
    }),
    html_code: ScriptColumn({ 
      label: 'Generated HTML',
      maxLength: 8000
    }),
    css_code: ScriptColumn({ 
      label: 'Generated CSS',
      maxLength: 8000
    }),
    created_by: ReferenceColumn({ 
      label: 'Created By',
      referenceTable: 'sys_user'
    }),
    last_modified: DateTimeColumn({ 
      label: 'Last Modified'
    }),
    version: StringColumn({ 
      label: 'Version',
      maxLength: 20,
      default: '1.0.0'
    }),
    is_template: StringColumn({
      label: 'Template Type',
      choices: {
        user_layout: { label: 'User Layout', sequence: 0 },
        system_template: { label: 'System Template', sequence: 1 },
        shared_template: { label: 'Shared Template', sequence: 2 }
      },
      default: 'user_layout'
    })
  },
  actions: ['create', 'read', 'update', 'delete'],
  allow_web_service_access: true,
  accessible_from: 'public',
  caller_access: 'tracking',
  display: 'name',
  extensible: true
});