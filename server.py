import http.server
import socketserver
import os
import shutil

# Set the port for the server
PORT = 8000

# Change directory to the current directory
os.chdir(os.path.dirname(os.path.abspath(__file__)))

# Rename new-index.html to index.html
if os.path.exists('new-index.html') and not os.path.exists('index.html'):
    os.rename('new-index.html', 'index.html')
    print("Renamed new-index.html to index.html")
elif os.path.exists('new-index.html') and os.path.exists('index.html'):
    print("Both new-index.html and index.html exist. Using index.html")

# Copy required files from www.realmadrid.com directory to root directory
if os.path.exists('www.realmadrid.com'):
    # Copy all JS and CSS files
    for file in os.listdir('www.realmadrid.com'):
        if file.endswith('.js') or file.endswith('.css'):
            src_path = os.path.join('www.realmadrid.com', file)
            if os.path.exists(src_path) and not os.path.exists(file):
                shutil.copy2(src_path, file)
                print(f"Copied {file} to root directory")

# Create a custom HTTP request handler to fix path issues
class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        # Remove the /www.realmadrid.com prefix if it exists in the path
        if path.startswith('/www.realmadrid.com/'):
            path = path[len('/www.realmadrid.com'):]
        # Replace any remaining references to www.realmadrid.com with localhost
        path = path.replace('www.realmadrid.com', 'localhost')
        return super().translate_path(path)

# Create a simple HTTP server with the custom handler
Handler = CustomHTTPRequestHandler

print(f"Starting server at http://localhost:{PORT}")
print("Press Ctrl+C to stop the server")

# Start the server
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server running at http://localhost:{PORT}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")