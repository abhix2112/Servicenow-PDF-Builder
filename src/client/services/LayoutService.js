export class LayoutService {
  constructor() {
    this.tableName = "x_984044_pdf_build_layout";
  }

  async saveLayout(layoutData) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify({
          name: layoutData.name,
          description: layoutData.description || '',
          layout_data: JSON.stringify(layoutData.layout),
          html_code: layoutData.htmlCode || '',
          css_code: layoutData.cssCode || '',
          version: layoutData.version || '1.0.0',
          is_template: layoutData.isTemplate || 'user_layout',
          last_modified: new Date().toISOString()
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: { message: 'Unknown error' } }));
        throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error saving layout:', error);
      throw error;
    }
  }

  async updateLayout(sysId, layoutData) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}/${sysId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify({
          name: layoutData.name,
          description: layoutData.description || '',
          layout_data: JSON.stringify(layoutData.layout),
          html_code: layoutData.htmlCode || '',
          css_code: layoutData.cssCode || '',
          version: layoutData.version || '1.0.0',
          is_template: layoutData.isTemplate || 'user_layout',
          last_modified: new Date().toISOString()
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: { message: 'Unknown error' } }));
        throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error updating layout:', error);
      throw error;
    }
  }

  async getLayouts(filters = {}) {
    try {
      const searchParams = new URLSearchParams(filters);
      searchParams.set('sysparm_display_value', 'all');
      searchParams.set('sysparm_limit', '1000');
      
      const response = await fetch(`/api/now/table/${this.tableName}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: { message: 'Unknown error' } }));
        throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
      }
      
      const { result } = await response.json();
      return result ? result : [];
    } catch (error) {
      console.error('Error fetching layouts:', error);
      throw error;
    }
  }

  async getLayout(sysId) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}/${sysId}?sysparm_display_value=all`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: { message: 'Unknown error' } }));
        throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
      }
      
      const { result } = await response.json();
      return result;
    } catch (error) {
      console.error('Error fetching layout:', error);
      throw error;
    }
  }

  async deleteLayout(sysId) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}/${sysId}`, {
        method: "DELETE",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      return response.ok;
    } catch (error) {
      console.error('Error deleting layout:', error);
      throw error;
    }
  }
}