from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from time import time
from threading import Thread
import subprocess,tempfile,os
os.chdir(Path(__file__).resolve().parent)
file=Path('index.html')
last=time()
class App(BaseHTTPRequestHandler):
 def do_GET(self):
  global last
  path=urlsplit(self.path).path
  if path not in ('/','/version'): return self.send_error(404)
  last=time()
  version=str(file.stat().st_mtime_ns)
  script="""<script>
    const buildVersion='%s';
    const place=sessionStorage.getItem('cue');
    if(place!==null) go(Number(place),true);
    let busy=Date.now();
    for(const k of ['keydown','pointerdown'])addEventListener(k,()=>busy=Date.now());
    setInterval(async()=>{
      try{
        const stamp=await(await fetch('/version',{cache:'no-store'})).text();
        if(stamp!==buildVersion && Date.now()-busy>3000 && p===target){
          sessionStorage.setItem('cue',target);
          location.reload();
        }
      }catch{}
    },1000)
  </script>"""%version
  data=(version if path=='/version' else file.read_text().replace('</body>',script+'</body>')).encode()
  self.send_response(200)
  self.send_header("Content-Type","text/plain" if path=='/version' else 'text/html; charset=utf-8')
  self.send_header("Cache-Control","no-store")
  self.send_header("Content-Length",str(len(data)))
  self.end_headers()
  self.wfile.write(data)
 def log_message(self,*args):pass
app=ThreadingHTTPServer(('127.0.0.1',0),App)
app.timeout=5
url='http://127.0.0.1:%d/'%app.server_port
print(url,flush=True)
subprocess.run(['open','-na','Google Chrome','--args','--user-data-dir='+tempfile.mkdtemp(prefix='Checkout-'),'--no-first-run','--no-default-browser-check','--window-size=1440,880','--app='+url],check=True)
while time()-last<900:app.handle_request()
