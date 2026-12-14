"""Regenerate the all-sites userscript without additional dependencies."""
import json
from html.parser import HTMLParser
from pathlib import Path

base = Path(__file__).parent
html = (base / 'Bench.html').read_text()
shell = (base / 'Overlay.js').read_text()
css = html.split('<style>', 1)[1].split('</style>', 1)[0].replace('body {', ':host {')
markup = '<main>' + html.split('<main>', 1)[1].split('</main>', 1)[0] + '</main>'

# Build static DOM nodes directly, including on sites enforcing Trusted Types.
class Layout(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tree = []
        self.stack = [self.tree]

    def handle_starttag(self, tag, attrs):
        children = []
        self.stack[-1].append([tag, {k: v or '' for k,v in attrs}, children])
        if tag != 'input':
            self.stack.append(children)

    def handle_endtag(self, tag):
        if tag != 'input':
            self.stack.pop()

    def handle_data(self, text):
        if text.strip():
            self.stack[-1].append(text.strip())

layout = Layout()
layout.feed(markup)
layout.close()
dom = """
    function appendLayout(parent,children){
      for(const child of children){
        if(typeof child==='string'){parent.append(child);continue}
        const [tag,attrs,nested]=child,el=document.createElement(tag);
        for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
        appendLayout(el,nested);parent.append(el);
      }
    }
    appendLayout(app, """ + json.dumps([['style', {}, [css]], *layout.tree], ensure_ascii=False) + ');'
engine = html[html.index('    const $ = (id)'):html.index('    $("start").disabled = true;')]
for old,new in [('document.getElementById(id)','app.getElementById(id)'),
                ('window.scrollTo(0, 0)','frame.contentWindow.scrollTo(0, 0)'),
                ('window.benchRevision','"installed"'),
                ('document.createElement(', 'doc.createElement('),
                ('localStorage.', 'storage.')]:
    engine = engine.replace(old,new)
script = shell.replace('// STATIC_LAYOUT',dom).replace('// BENCH_ENGINE', engine)
(base / 'Mental-Bench.user.js').write_text(script)
