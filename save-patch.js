window.require = function(module) {
    if (module === 'fs' || module === 'path' || module === 'electron') {
        console.log("Patching Save System: Redirecting " + module + " to localStorage.");
        return {
            writeFileSync: function(path, data) {
                localStorage.setItem('VS_SAVE_DATA', data);
                console.log("Game Saved to Browser!");
            },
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
window.process = { platform: 'web', env: {} };
