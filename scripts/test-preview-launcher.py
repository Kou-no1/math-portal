import json
import subprocess
import sys
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError

root = Path(sys.argv[1]).resolve()
launcher = root / 'launch-preview.py'
subprocess.run([sys.executable, str(launcher), '--check'], check=True)
p = subprocess.Popen([sys.executable, str(launcher), '--port', '0', '--no-open'], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
try:
    assert p.stdout.readline().startswith('Integrity OK:')
    base = p.stdout.readline().strip()
    assert base.startswith('http://127.0.0.1:') and base.endswith('/math-portal-preview/')
    def get(path, headers=None):
        try:
            with urlopen(Request(base+path, headers=headers or {}), timeout=8) as r:
                return r.status, r.headers, r.read()
        except HTTPError as e:
            return e.code, e.headers, e.read()
    assert get('')[0] == 200
    m = json.loads((root / 'tutorial-manifest.json').read_text(encoding='utf-8'))
    assert len(m['videos']) == 8
    assert get('guide/tutorials.html')[2].count(b'<video ') == len(m['videos'])
    for v in m['videos']:
        code, headers, body = get(v['file'], {'Range': 'bytes=0-31'})
        assert code == 206 and len(body) == 32
        assert headers['Content-Range'] == 'bytes 0-31/' + str(v['bytes'])
        assert get(v['file'], {'Range': 'bytes=-3'})[0] == 206
        assert get(v['file'], {'Range': 'bytes=999999999-'})[0] == 416
    assert get('%2e%2e/other')[0] == 404
    assert get('not-in-manifest')[0] == 404
    print('PASS: local launcher, eight MP4 byte ranges, scope and integrity')
finally:
    p.terminate()
    p.wait(timeout=5)
