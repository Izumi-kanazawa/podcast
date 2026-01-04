#!/usr/bin/env python3
import http.server
import socketserver
import os

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        super().end_headers()
    
    def guess_type(self, path):
        mimetype = super().guess_type(path)
        if mimetype[0] and mimetype[0].startswith('text/'):
            return (mimetype[0] + '; charset=utf-8', mimetype[1])
        return mimetype

PORT = 8080
os.chdir('/Users/asaitoshikatsu/claude-projects/web-dev-project/izumigaoka-podcast')

with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
    print(f"サーバー起動: http://localhost:{PORT}")
    httpd.serve_forever()