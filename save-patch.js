
// This script redirects Electron-style saving to Browser-style localStorage
window.require = function(module) {
    if (module === 'fs' || module === 'path' || module === 'electron') {
        console.log("Patching Save System: Redirecting " + module + " to localStorage.");
        return {
            // Mocking the 'fs' (File System) write commands
            writeFileSync: function(path, data) {
                localStorage.setItem('VS_SAVE_DATA', data);
                console.log("Game Saved to Browser!");
            },
            // Mocking the 'fs' read commands
            readFileSync: function(path) {
                const data = localStorage.getItem('VS_SAVE_DATA');
                return data ? data : null;
            },
            existsSync: function(path) {
                return localStorage.getItem('VS_SAVE_DATA') !== null;
            }
        };
    }
};
// Add a global 'process' object so the game doesn't crash looking for Node.js
window.process = { platform: 'web', env: {} };