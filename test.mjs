// Run with node --test test.mjs. No packages or network required.
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
const code=html.split('<script>')[1].split('</script>')[0];
// Minimal element substitutes for UI state tests, not a layout engine.
function open(language='ko-KR'){
 const nodes=new Map();
 const el=id=>{if(!nodes.has(id))nodes.set(id,{focus(){},value:'',checked:false});return nodes.get(id)};
 const doc={getElementById:el,documentElement:{}};
 const context=vm.createContext({document:doc,navigator:{language},URL,confirm:()=>true,setTimeout:()=>1,clearTimeout(){}});
 const run=source=>vm.runInContext(source,context);
 run(code);
 return {el,run,doc};
}
test('offline policy and no remote scripts',()=>{
 assert.match(html,/default-src 'none'/);assert.doesNotMatch(html,/<script[^>]*src=|fetch\(|XMLHttpRequest/);
});
test('both languages and demo',()=>{
 const {run,doc,el}=open();assert.equal(doc.documentElement.lang,'ko');
 run("action('demo')");el('lang').onchange({target:{value:'en'}});
 assert.equal(doc.documentElement.lang,'en');assert.match(el('app').innerHTML,/Try sample/);
 assert.equal(open('fr').doc.documentElement.lang,'en')
});
test('quoted multiline CSV and UTF-8 BOM round trip',()=>{
 const {run}=open();assert.equal(run(`parse(csv([{...sample[0],name:'테스트, "big"'}],keys),'a.csv')[0].specs===sample[0].specs`),true);
 assert.throws(()=>run(`parseCSV('name,brand\\n"broken')`));
 assert.throws(()=>run(`parseCSV('name,name\\na,b')`));
});
test('spreadsheet formula protection',()=>{
 assert.ok(open().run(`csv([{name:' =SUM(1)'}],['name'])`).includes("' =SUM"))
});
test('type, price, currency, URL and spec validation',()=>{
 const {run}=open();assert.equal(run('audit(sample[0]).length'),0);
 for(const obj of [{price:'-2'},{price:'0'},{currency:'₩'},{source_url:'javascript:alert(1)'},{source_url:'https://a:b@example.com'},{specs:'a=2\na=3'}]){
  assert.ok(run('audit({...sample[0],...'+JSON.stringify(obj)+'}).length')>0)
 }
 assert.throws(()=>run(`parse('[{"price":true}]','a.json')`));
 assert.throws(()=>run(`parse(JSON.stringify(Array(501).fill(sample[0])),'a.json')`));
});
test('catalog duplicate checks and product schema',()=>{
 const {run}=open();
 assert.ok(run('rows=[sample[0],sample[0]];review().every(x=>x.errors.length)'));
 assert.equal(run('product(sample[0]).additionalProperty[1].value'),'10 W')
});
test('input survives language change and HTML stays escaped',()=>{
 const {run,el}=open();el('name').value='<img src=x>';el('name').oninput();
 run("lang='en';refresh()");assert.equal(el('name').value,'<img src=x>');assert.doesNotMatch(el('picker').innerHTML,/<img/);
 run("action('demo');tab=1;output()");assert.equal(JSON.parse(el('preview').textContent).model,'OM-20');
});
