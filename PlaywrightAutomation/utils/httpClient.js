const { APIRequestContext } = require('@playwright/test');

class HttpClient {
    constructor(context) {
        this.context = context;
    }

    /**
     * Make a GET request to the specified URL
     * @param {string} url - The URL to request
     * @param {object} options - Optional request options (headers, params, etc.)
     * @returns {Promise<object>} Response object with status, body, and headers
     */
    async get(url, options = {}) {
        try {
            const response = await this.context.get(url, {
                headers: options.headers || {},
                params: options.params || {},
                timeout: options.timeout || 30000
            });

            const body = await response.json().catch(() => response.text());
            
            return {
                status: response.status(),
                statusText: response.statusText(),
                headers: response.headers(),
                body: body,
                ok: response.ok()
            };
        } catch (error) {
            console.error(`GET request failed for ${url}:`, error.message);
            throw error;
        }
    }

    /**
     * Make a GET request and return just the parsed JSON body
     * @param {string} url - The URL to request
     * @param {object} options - Optional request options
     * @returns {Promise<object>} Parsed JSON response
     */
    async getJson(url, options = {}) {
        const response = await this.get(url, options);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        return response.body;
    }

    /**
     * Make a GET request with query parameters
     * @param {string} baseUrl - The base URL
     * @param {object} params - Query parameters object
     * @param {object} options - Optional request options
     * @returns {Promise<object>} Response object
     */
    async getWithParams(baseUrl, params, options = {}) {
        return this.get(baseUrl, { ...options, params });
    }
}

module.exports = { HttpClient };
