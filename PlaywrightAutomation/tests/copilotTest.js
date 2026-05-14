const { browser } = require('@playwright/test');
const { HttpClient } = require('./utils/httpClient');

(async () => {
    const context = await browser.newContext();
    const request = context.request;
    const http = new HttpClient(request);

    // Simple GET
    const response = await http.get('https://api.example.com/data');
    console.log(response.body);

    // GET with JSON parsing
    const data = await http.getJson('https://api.example.com/users');
    
    // GET with query parameters
    const filtered = await http.getWithParams('https://api.example.com/search', {
        q: 'test',
        limit: 10
    });
})();