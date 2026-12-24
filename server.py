#!/usr/bin/env python3
"""Local-only Python launcher with a versioned SQLite journal."""
import argparse
import contextlib
from http.cookies import SimpleCookie, CookieError
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import mimetypes
from pathlib import Path
import re
import secrets
import sqlite3
import sys
import threading
import webbrowser
from urllib.parse import urlsplit

BASE = Path(__file__).resolve().parent
PUBLIC = BASE / 'dist'
STORE = Path.home() / '.the-paradox' / 'journal.sqlite3'
MAX_BYTES = 5 * 1024 * 1024
TYPES = {'.woff': 'font/woff', '.js': 'text/javascript', '.css': 'text/css',
         '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.webp': 'image/webp',
         '.html': 'text/html; charset=utf-8'}


def valid(state):
    """Reject invalid records before writing to the journal."""
    def integer(n, low=0, high=8639999999999999):
        return type(n) is int and low <= n <= high

    def entry(r, draft=False):
        if not isinstance(r, dict) or not integer(r.get('id'), 1, 40):
            return False
        p = r.get('path')
        if not isinstance(p, list) or len(p) > 3 or (not draft and len(p) != 3):
            return False
        if not integer(r.get('first'), 0, 1) and not (r.get('first') is None and not p):
            return False
        if not draft and not integer(r.get('at')):
            return False
        return all(integer(v, 0, 2 if j == 2 else 1) for j, v in enumerate(p))

    if not isinstance(state, dict) or state.get('version') != 1:
        return False
    if not integer(state.get('active'), 1, 40) or not integer(state.get('updated')):
        return False
    if not all(isinstance(state.get(k), dict) for k in ('settings','contexts','notes','drafts')):
        return False
    if not all(isinstance(state.get(k), list) for k in ('saved', 'runs')):
        return False
    if not all(integer(x,1,40) for x in state['saved']) or not all(map(entry,state['runs'])):
        return False
    if not all(entry(r,True) and k == str(r['id']) for k,r in state['drafts'].items()):
        return False
    keys = {str(x) for x in range(1,41)}
    for key,note in state['notes'].items():
        if key not in keys or not isinstance(note,str) or len(note) > 5000:
            return False
    for key,note in state['contexts'].items():
        if not re.fullmatch(r'[0-9]{1,2}-[0-9]{1,2}',key) or not isinstance(note,str) or len(note)>1500:
            return False
    s=state['settings']
    return (s.get('quality') in ('auto','low','high') and s.get('motion') in ('auto','full','reduced')
            and type(s.get('sound')) is bool and all(integer(s.get(k),0,100) for k in ('music','ambient','effects')))


class Journal:
    def __init__(self, db_path):
        self.path = Path(db_path)
        self.path.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
        with self.connect() as db:
            db.execute('CREATE TABLE IF NOT EXISTS journal(profile TEXT PRIMARY KEY, revision INTEGER NOT NULL, body TEXT NOT NULL)')

    @contextlib.contextmanager
    def connect(self):
        with contextlib.closing(sqlite3.connect(self.path,timeout=5)) as db:
            with db:
                yield db

    def get(self, profile):
        with self.connect() as db:
            row=db.execute('SELECT revision,body FROM journal WHERE profile=?',(profile,)).fetchone()
        return {'revision':row[0], 'state':json.loads(row[1])} if row else {'revision':0,'state':None}

    def put(self, profile, revision, state):
        if not valid(state):
            raise ValueError('Bad state')
        body=json.dumps(state,separators=(',',':'),allow_nan=False)
        with self.connect() as db:
            db.execute('BEGIN IMMEDIATE')
            row=db.execute('SELECT revision FROM journal WHERE profile=?',(profile,)).fetchone()
            if (row[0] if row else 0)!=revision:
                return None
            db.execute('INSERT OR REPLACE INTO journal VALUES (?,?,?)',(profile,revision+1,body))
        return revision+1


def static_content(path):
    if path in ('/','/index.html'):
        body=(PUBLIC/'index.html').read_bytes()
        return TYPES['.html'], body.replace(b'<!--LOCAL_SERVICE-->',b'<script src="/local-mode.js"></script>')
    if path=='/local-mode.js':
        return TYPES['.js'],b'window.PARADOX_LOCAL=true;'
    if not re.fullmatch(r'/(?:(?:art|sound|js|fonts)/)?[a-zA-Z0-9_-]+[.][a-zA-Z0-9]+',path):
        return None
    file=(PUBLIC/path[1:]).resolve()
    if PUBLIC not in file.parents or not file.is_file():
        return None
    return TYPES.get(file.suffix,mimetypes.guess_type(file.name)[0] or 'application/octet-stream'),file.read_bytes()


class ParadoxHandler(BaseHTTPRequestHandler):
    server_version='TheParadox/1.0'

    def log_message(self,*args):
        pass

    def reply(self,status,obj,kind='application/json',cookie=None):
        raw=obj if isinstance(obj,bytes) else json.dumps(obj,separators=(',',':')).encode()
        self.send_response(status)
        self.send_header('Content-Type',kind)
        self.send_header('Content-Length',str(len(raw)))
        self.send_header('Cache-Control','no-store' if kind.startswith(('application/json','text/html')) else 'no-cache')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'")
        if cookie:
            self.send_header('Set-Cookie','paradox_profile='+cookie+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=31536000')
        self.end_headers()
        if self.command!='HEAD':
            self.wfile.write(raw)

    def profile(self):
        c=SimpleCookie()
        try:
            c.load(self.headers.get('Cookie',''))
        except CookieError:
            return None
        item=c.get('paradox_profile')
        if item and re.fullmatch(r'[a-f0-9]{48}',item.value):
            return item.value
        return None

    def allowed(self):
        host=self.headers.get('Host','')
        port=self.server.server_port
        return (host in (f'127.0.0.1:{port}',f'localhost:{port}') and
                self.headers.get('Origin','http://'+host)=='http://'+host and
                self.headers.get('Sec-Fetch-Site')!='cross-site')

    def do_GET(self):
        if not self.allowed():
            return self.reply(403,{'error':'Local requests only'})
        path=urlsplit(self.path).path
        if path=='/api/state':
            if self.headers.get('X-Paradox')!='1':
                return self.reply(403,{'error':'Application header required'})
            key=self.profile() or secrets.token_hex(24)
            return self.reply(200,self.server.journal.get(key),cookie=key)
        item=static_content(path)
        if not item:
            return self.reply(404,{'error':'Resource not found'})
        return self.reply(200,item[1],item[0])

    do_HEAD=do_GET

    def do_PUT(self):
        key=self.profile()
        if not key or not self.allowed() or self.headers.get('X-Paradox')!='1':
            return self.reply(403,{'error':'Open this application locally first'})
        if self.path!='/api/state':
            return self.reply(404,{'error':'Unknown endpoint'})
        if self.headers.get_content_type()!='application/json':
            return self.reply(415,{'error':'JSON required'})
        try:
            size=int(self.headers.get('Content-Length','-1'))
            if size<0 or size>MAX_BYTES:
                return self.reply(413,{'error':'Maximum save size is 5 MiB'})
            state=json.loads(self.rfile.read(size))
            result=self.server.journal.put(key,int(self.headers.get('If-Match','-1')),state)
        except (ValueError,TypeError,RecursionError,OverflowError):
            return self.reply(400,{'error':'Invalid state'})
        except sqlite3.Error:
            return self.reply(503,{'error':'Could not write to SQLite'})
        if result is None:
            return self.reply(409,{'error':'Revision conflict'})
        return self.reply(200,{'revision':result})


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port',type=int,default=8765)
    parser.add_argument('--no-browser',action='store_true')
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    if args.check:
        files=['index.html','style.css','mark.svg','art/ice.webp','art/gate.webp']
        files += [f'js/{k}.js' for k in ('stories','engine','lab','maps','stage','app')]
        files += [f'art/{x}.webp' for x in range(1,41)]
        files += [f'sound/{k}.mp3' for k in 'threshold water sky shadow wind rain shore decision discovery reversal'.split()]
        for name in files:
            if not static_content('/'+name):
                sys.exit('Missing file: '+name)
        print('All story, sound, image and application files found.')
        return
    with ThreadingHTTPServer(('127.0.0.1',args.port),ParadoxHandler) as http:
        http.journal=Journal(STORE)
        url=f'http://127.0.0.1:{http.server_port}/'
        print(f'The Paradox is ready at {url}\nKeep this window open. Press Ctrl+C to stop.\nJournal: {STORE}',flush=True)
        if not args.no_browser:
            threading.Timer(.45,webbrowser.open,args=(url,)).start()
        try:
            http.serve_forever()
        except KeyboardInterrupt:
            print('Stopped.')


if __name__=='__main__':
    try:
        main()
    except (OSError,sqlite3.Error) as err:
        sys.exit(f'Startup failed: {err}\nIf the port is busy, try python server.py --port 8766')

