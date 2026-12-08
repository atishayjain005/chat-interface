const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({ testDir: './tests', use: { baseURL: process.env.CHAT_TEST_URL || 'http://127.0.0.1:4187' }, webServer: process.env.CHAT_TEST_URL ? undefined : { command: 'python3 -m http.server 4187 --bind 127.0.0.1', port: 4187 } });
