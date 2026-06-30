from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import json
import os
from pathlib import Path


class LoveSiteHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path in ('/', '/index.html'):
            self.path = '/love.html'

        if self.path == '/api/images-history':
            images_dir = Path(__file__).resolve().parent / 'assets' / 'images history'
            image_files = []
            if images_dir.exists():
                image_files = sorted(
                    file_name
                    for file_name in os.listdir(images_dir)
                    if os.path.isfile(images_dir / file_name)
                    and file_name.lower().endswith(('.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'))
                )

            payload = json.dumps({'images': image_files}).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Content-Length', str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        return super().do_GET()


if __name__ == '__main__':
    port = 8000
    server = ThreadingHTTPServer(('0.0.0.0', port), LoveSiteHandler)
    print(f'Servindo o site em http://127.0.0.1:{port}')
    server.serve_forever()
