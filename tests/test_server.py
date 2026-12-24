"""Exercise the Python API through in-memory HTTP requests without opening a port."""
import unittest
import io
import json
import pathlib
import sys
import tempfile
from types import SimpleNamespace
from concurrent.futures import ThreadPoolExecutor
import subprocess
import shutil

BASE = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0,str(BASE))
from server import Journal, ParadoxHandler, PUBLIC, static_content, valid

class Connection:
    def __init__(self,raw):
        self.stream=io.BytesIO(raw)
        self.data=b''
    def makefile(self,*args,**kwargs):
        return self.stream
    def sendall(self,raw):
        self.data+=raw

class TestParadox(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.db=pathlib.Path(self.temp.name)/'test.sqlite3'
        self.app=SimpleNamespace(journal=Journal(self.db),server_port=8765)
        self.state={'version':1,'active':1,'updated':900,'drafts':{},'notes':{'1':'My first choice ₹'},'runs':[],
                    'contexts':{},'saved':[1],'settings':{'sound':True,'music':50,'effects':20,'ambient':90,'quality':'auto','motion':'auto'}}
    def request(self,method='GET',path='/api/state',cookie='',body=None,rev=0,origin='http://127.0.0.1:8765'):
        raw=json.dumps(body).encode() if body else b''
        headers=[f'{method} {path} HTTP/1.0','Host: 127.0.0.1:8765',f'Origin: {origin}',f'Cookie: {cookie}',
                 'X-Paradox: 1',f'If-Match: {rev}','Content-Type: application/json',f'Content-Length: {len(raw)}','','']
        client=Connection(('\r\n'.join(headers)).encode()+raw)
        ParadoxHandler(client,('127.0.0.1',1234),self.app)
        head,body=client.data.split(b'\r\n\r\n',1)
        return int(head.split(b' ')[1]),head.decode(),body
    def test_assets(self):
        for f in PUBLIC.rglob('*'):
            if f.is_file():
                path='/'+f.relative_to(PUBLIC).as_posix()
                self.assertTrue(static_content(path)[1],path)
        self.assertIn(b'local-mode.js',self.request(path='/')[2])
        self.assertIn(b'PARADOX_LOCAL',self.request(path='/local-mode.js')[2])
        self.assertEqual(self.request(path='/../server.py')[0],404)
        self.assertEqual(self.request(origin='http://elsewhere.invalid')[0],403)
    def test_roundtrip(self):
        status,head,body=self.request()
        self.assertEqual(status,200)
        self.assertIsNone(json.loads(body)['state'])
        cookie=head.split('Set-Cookie: ')[1].split(';')[0]
        self.assertEqual(self.request('PUT',cookie=cookie,body=self.state)[0],200)
        self.app.journal=Journal(self.db)
        self.assertEqual(json.loads(self.request(cookie=cookie)[2])['state'],self.state)
        self.assertEqual(self.request('PUT',cookie=cookie,body=self.state)[0],409)
        self.assertEqual(self.request('PUT',cookie=cookie,body={'wrong':1},rev=1)[0],400)
        self.assertIsNone(json.loads(self.request()[2])['state'])
        self.assertEqual(self.request('PUT',body=self.state)[0],403)
    def test_concurrent(self):
        with ThreadPoolExecutor(2) as pool:
            results=list(pool.map(lambda _: self.app.journal.put('test',0,self.state),range(2)))
        self.assertCountEqual(results,[None,1])
    @unittest.skipUnless(shutil.which('node'),'Node.js needed for the cross-language fixture')
    def test_all_stories(self):
        body=json.loads(subprocess.check_output(['node',str(BASE/'tests'/'routes.cjs'),'--sample']))
        self.assertTrue(valid(body))
        self.app.journal.put('demo',0,body)
        self.assertEqual(len(self.app.journal.get('demo')['state']['runs']),40)

if __name__=='__main__':
    unittest.main()

