const {chromium}=require('playwright'), assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'chrome',args:process.env.DIRECT?['--no-proxy-server','--disable-quic']:[]});
try{
const p=await b.newPage({viewport:{width:1366,height:768}});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
let r=await p.goto('https://pres.amatlab.uk/',{timeout:18000});assert.equal(r.status(),200);
await p.waitForFunction(()=>typeof active!=='undefined'&&entry===1,null,{timeout:4500});
for(const i of [1,2,3,4,3]){await p.keyboard.press(i<await p.evaluate(()=>p)?'ArrowLeft':'ArrowRight');await p.waitForFunction(i=>p===i,i,{timeout:4200})}
const result=await p.evaluate(()=>({title:document.title,slides:story.notes.length,chapters:document.querySelectorAll('[id^=chapter]').length,fonts:document.fonts.check('650 40px "DM Sans"'),maxNote:Math.max(...story.notes.map(n=>n.length))}));console.log(result,errors);
assert.equal(result.slides,15);assert.equal(result.chapters,5);assert(result.maxNote<65);assert.deepEqual(errors,[]);
}finally{await b.close()}})()
