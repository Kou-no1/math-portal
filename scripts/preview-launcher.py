#!/usr/bin/env python3
"""Read-only, loopback-only development preview. No installation or upload."""
import argparse
import hashlib
import json
import mimetypes
import re
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
PREFIX = '/math-portal-preview/'
INVENTORY = 'preview-integrity.json'


def verify(root=ROOT):
    manifest = json.loads((root / INVENTORY).read_text(encoding='utf-8'))
    if manifest['version'] != 'V3-RC1':
        raise ValueError('Unexpected manifest version')
    files = manifest['files']
    if len(files) != len({f['path'] for f in files}):
        raise ValueError('Duplicate paths')
    for item in files:
        path = (root / item['path']).resolve()
        if not path.is_relative_to(root):
            raise ValueError('Path escapes bundle')
        data = path.read_bytes()
        if len(data) != item['bytes']:
            raise ValueError('Size mismatch: ' + item['path'])
        if hashlib.sha256(data).hexdigest() != item['sha256']:
            raise ValueError('Hash mismatch: ' + item['path'])
    return {f['path'] for f in files} | {INVENTORY}


def parse_range(value, size):
    match = re.fullmatch(r'bytes=(\d*)-(\d*)', value.strip())
    if not match or not size or not any(match.groups()):
        raise ValueError('Invalid range')
    a, b = match.groups()
    if not a:
        count = int(b)
        if count <= 0:
            raise ValueError('Invalid suffix')
        return max(0, size-count), size-1
    first = int(a)
    last = int(b) if b else size-1
    if first >= size or last < first:
        raise ValueError('Unsatisfiable range')
    return first, min(last, size-1)


def handler(root, allowed):
    class PreviewHandler(BaseHTTPRequestHandler):
        def do_HEAD(self):
            self.serve(False)

        def do_GET(self):
            self.serve(True)

        def serve(self, body):
            path = unquote(urlsplit(self.path).path)
            if not path.startswith(PREFIX):
                self.send_error(404)
                return
            rel = path[len(PREFIX):]
            if not rel or rel.endswith('/'):
                rel += 'index.html'
            if rel not in allowed or not rel or '\\' in rel or '..' in rel.split('/'):
                self.send_error(404)
                return
            file = (root / rel).resolve()
            if not file.is_relative_to(root) or not file.is_file():
                self.send_error(404)
                return
            size = file.stat().st_size
            start, end, status = 0, size-1, 200
            if file.suffix == '.mp4' and self.headers.get('Range'):
                try:
                    start, end = parse_range(self.headers['Range'], size)
                    status = 206
                except ValueError:
                    self.send_response(416)
                    self.send_header('Content-Range', f'bytes */{size}')
                    self.send_header('Content-Length', '0')
                    self.end_headers()
                    return
            content_type = {'.js': 'text/javascript', '.mjs': 'text/javascript', '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json'}.get(file.suffix, mimetypes.guess_type(file.name)[0] or 'application/octet-stream')
            self.send_response(status)
            self.send_header('Content-Type', content_type)
            self.send_header('Content-Length', str(end-start+1))
            self.send_header('Cache-Control', 'no-store')
            self.send_header('X-Content-Type-Options', 'nosniff')
            if file.suffix == '.mp4':
                self.send_header('Accept-Ranges', 'bytes')
            if status == 206:
                self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
            self.end_headers()
            if body:
                try:
                    with file.open('rb') as stream:
                        stream.seek(start)
                        remaining = end-start+1
                        while remaining:
                            chunk = stream.read(min(65536, remaining))
                            if not chunk:
                                break
                            self.wfile.write(chunk)
                            remaining -= len(chunk)
                except (BrokenPipeError, ConnectionResetError):
                    pass
    return PreviewHandler


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='verify files only')
    parser.add_argument('--no-open', action='store_true', help='do not open browser')
    parser.add_argument('--port', type=int, default=8765)
    args = parser.parse_args()
    allowed = verify()
    print(f'Integrity OK: {len(allowed)-1} files', flush=True)
    if args.check:
        return
    with ThreadingHTTPServer(('127.0.0.1', args.port), handler(ROOT, allowed)) as server:
        url = f'http://127.0.0.1:{server.server_port}{PREFIX}'
        print(url, flush=True)
        if not args.no_open:
            webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == '__main__':
    main()
