import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const live=process.env.REVIEW_URL
if(live)assert(/^https:\/\/[a-z0-9-]+\.pages\.dev\/?$/.test(live))
const server=live?null:await preview({preview:{host:'127.0.0.1',port:4197,strictPort:true}})
const url=live||'http://127.0.0.1:4197/'
const output=live?'review/live/':'review/rebuilt/'
fs.mkdirSync(output,{recursive:true})
const browser=await chromium.launch()
try{
for(const [width,height,name] of [[1440,920,'desktop'],[390,844,'mobile']]){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
 page.setDefaultTimeout(live?20000:4500)
 const errors=[]
 page.on('pageerror',e=>errors.push(String(e)))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 assert((await page.goto(url)).ok())
 await page.evaluate(()=>document.fonts.ready)
 await page.screenshot({path:output+name+'.png'})
 await page.screenshot({path:output+name+'-full.png',fullPage:true})
 await page.locator('#studio').screenshot({path:output+name+'-studio.png'})
 const click=async s=>page.locator(s).click()
 const fits=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' horizontal overflow')
 await fits()
 for(const link of await page.locator('a[href^="#"]:not(.skip)').all()){
 if(!await link.isVisible())await click('#menu')
 const href=await link.getAttribute('href')
 await link.click()
 assert.equal(new URL(page.url()).hash,href)
 }
 for(const [i,correct] of ['6','8','24'].entries()){
 await click('#quizNav button:nth-child('+(i+1)+')')
 for(const [str,feedback] of [['-2','Enter'],['1','Try again'],[correct,'Accepted']]){
 await page.fill('input',str)
 await click('form button')
 assert((await page.innerText('#status')).startsWith(feedback))
 }
 await click('#explain')
 assert((await page.innerText('#status')).startsWith('Answer'))
 }
 for(const [i,count] of [5,5,5,6,1].entries()){
 await click('#mediaNav button:nth-child('+(i+1)+')')
 for(let n=0;n<count;n++){
 await fits()
 if(i===0||i===3)await page.locator('#stage img').evaluate(e=>e.decode())
 if(i===4){
 await page.evaluate(async()=>{const v=document.querySelector('video');v.muted=true;await v.play()})
 await page.waitForFunction(()=>document.querySelector('video').currentTime>0.2)
 await page.evaluate(()=>document.querySelector('video').pause())
 await click('#stage summary')
 }
 assert((await page.innerText('#count')).includes('0'+(n+1)+' /'))
 if(await page.isVisible('#save'))assert((await page.request.get(new URL(await page.getAttribute('#save','href'),page.url()).href)).ok())
 if(count>1)await click('#controls button:last-child')
 }
 if(count>1)await click('#controls button:first-child')
 }
 for(const piece of await page.locator('#pieceNav button').all()){
 await piece.click()
 assert((await page.innerText('#piece')).length>100)
 await fits()
 }
 for(const filter of await page.locator('#filter button').all()){
 await filter.click()
 const label=await filter.innerText()
 for(const day of await page.locator('#days button').all()){
 await day.click()
 const detail=await page.innerText('#day')
 assert(detail.includes('DAY '+Number(await day.innerText())+' /'))
 assert(label==='All'||detail.includes(label.toUpperCase()))
 }
 }
 for(const summary of await page.locator('#ops summary').all()) {await summary.click();await fits();await summary.click()}
 for(const link of await page.locator('a[download]').all())assert((await page.request.get(new URL(await link.getAttribute('href'),page.url()).href)).ok())
 for(const w of [320,768,1024,1280]){await page.setViewportSize({width:w,height});await fits()}
 assert.deepEqual(errors,[])
 console.log(name,'passed')
 await page.close()
}
const proof=await browser.newPage({viewport:{width:880,height:1300}})
await proof.goto(url)
await proof.evaluate(async()=>{
 document.body.style='display:grid;grid-template-columns:repeat(4,1fr);align-items:start'
 document.body.replaceChildren()
 for(const [key,n] of [['meme',5],['slide',6]]){
 for(let i=1;i<=n;i++){
 const img=new Image()
 img.width=218
 img.src='/'+key+i+'.png'
 document.body.append(img)
 await img.decode()
 }}
})
await proof.screenshot({path:output+'assets.png'})
for(const file of fs.readdirSync('dist',{recursive:true})){
 assert(!/\.map$|\.env|\.py$|\.log$|node_modules|review|watch\.html/.test(file))
 if(/\.(js|css|html|csv)$/.test(file))assert(!/C:[\\/]|@gmail\.com|ghp_|vcp_|PRIVATE KEY|sk-proj-/.test(fs.readFileSync('dist/'+file,'utf8')))
}
console.log('Public artifact scan passed')
}finally{await browser.close();server?.httpServer.close()}
