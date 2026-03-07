import http.server
import socketserver
import webbrowser
import os

# Set the port number
PORT = 8000

# This ensures the browser recognizes Javascript and JSON correctly
Handler = http.server.SimpleHTTPRequestHandler
Handler.extensions_map.update({
    '.js': 'application/javascript',
    '.json': 'application/json',
})

def start_server():
    # Change directory to where this script is located
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"--- Vampire Survivors Port ---")
        print(f"Server started at http://localhost:{PORT}")
        print(f"Press CTRL+C to stop the server.")
        
        # Automatically open the game in your browser
        webbrowser.open(f"http://localhost:{PORT}")
        
        # Keep the server running
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
            httpd.server_close()

if __name__ == "__main__":
    start_server()