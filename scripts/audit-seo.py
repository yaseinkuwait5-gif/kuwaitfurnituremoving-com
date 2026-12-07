"""Audit preserved source links and HTTP responses. Run against the app before publishing."""
import concurrent.futures
import json
import sys
from pathlib import Path
from urllib.parse import quote
import requests

base = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8080'
manifest = json.loads(Path('src/content/manifest.json').read_text())
plan = json.loads(Path('src/content/seo/plan.json').read_text())
aliases = json.loads(Path('src/content/aliases.json').read_text())
paths = {page['path'] for page in manifest} | set(aliases)

def check(path):
    expected = 301 if path in plan['redirects'] else 200
    try:
        url = base.rstrip('/') + ('/' + quote(path, safe='') + '/' if path else '/')
        response = requests.get(url, timeout=90, allow_redirects=False)
        return {'path': path, 'status': response.status_code, 'expected': expected,
                'ok': response.status_code == expected, 'location': response.headers.get('Location')}
    except requests.RequestException as error:
        return {'path': path, 'expected': expected, 'ok': False, 'error': str(error)}

with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
    results = list(pool.map(check, sorted(paths)))
Path('/tmp/seo-http-audit.json').write_text(json.dumps(results, ensure_ascii=False, indent=2))
failed = [row for row in results if not row['ok']]
print(json.dumps({'checked':len(results),'passing':len(results)-len(failed),'failures':failed},ensure_ascii=False))
if failed:
    raise SystemExit(1)
