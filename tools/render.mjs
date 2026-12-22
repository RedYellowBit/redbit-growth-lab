import {chromium} from 'playwright'
import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import ff from '@ffmpeg-installer/ffmpeg'
const b=await chromium.launch()
const page=await b.newPage({viewport:{width:1080,height:1080}})
const font=(name,path)=>'@font-face{font-family:'+name+';src:url(data:font/woff2;base64,'+readFileSync('node_modules/@fontsource/'+path).toString('base64')+')}'
const css=font('heavy','anton/files/anton-latin-400-normal.woff2')+font('code','ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2')+`
*{box-sizing:border-box;margin:0}body{background:#111;color:#fff1d8;font:42px code;letter-spacing:-2px}main{height:100vh;padding:62px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}header,footer{display:flex;justify-content:space-between;font:32px code;letter-spacing:0}header{border-bottom:3px solid;padding-bottom:20px}footer{border-top:3px solid;padding-top:20px}h1{font:107px/1.15 heavy;text-transform:uppercase}strong{color:#ff4436;font-weight:400}article{background:#fff1d8;color:#111;padding:36px;transform:rotate(-3deg);margin:15px}em{background:#ff4436;color:#101010;padding:0 10px;font-style:normal}p{font:56px/1.22 code}section{display:flex;gap:24px;align-items:center;justify-content:center;font:100px heavy}i{display:grid;place-items:center;background:#fff1d8;color:#111;width:170px;height:170px;border-radius:100%;font:98px heavy;box-shadow:0 13px #ff4436}small{font:36px code}aside{border:4px solid;padding:32px}b{font:72px heavy}div{overflow-wrap:anywhere}`
async function draw(label,body,num,foot='RED BIT   //   CP FILES'){
 await page.setContent('<style>'+css+'</style><main><header><span>✳ RED BIT</span>'+label+'</header>'+body+'<footer>'+foot+'<span>'+num+'</span></footer></main>')
 await page.evaluate(()=>document.fonts.ready)
 if(await page.evaluate(()=>Array.from(document.querySelectorAll('main,*:is(article,aside,h1,p)')).some(el=>el.scrollWidth>el.clientWidth+2||el.scrollHeight>el.clientHeight+2))) console.log(label,num,await page.evaluate(()=>Array.from(document.querySelectorAll("main,article,aside,h1,p")).map(e=>[e.tagName,e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight])))
}
const memes=[
['CONTEST LOST & FOUND','<h1>Missing since<br><strong>problem B.</strong></h1><article>ONE EQUALS SIGN<br><br>Last seen next to &lt;<br>in a perfectly good &lt;=</article><div>Reward: 47 minutes of my life.</div>'],
['POST-CONTEST INTERVIEW','<aside>Interviewer<br><b>Where do you see<br>yourself in five years?</b></aside><div>Me, after reading the editorial</div><h1>Solving B<br><strong>independently.</strong></h1>'],
['MEDICAL REPORT','<h1>Cause of<br><strong>time limit.</strong></h1><article>Algorithm: O(n)<br>Input: 200,000 numbers<br>Output: 200,000 lines of<br><em>“got here”</em></article><div>The good news is it got there.</div>'],
['OFFICIAL RECEIPT','<article style="transform:rotate(2deg)">UPSOLVE EXPRESS<br>----------------------------<br>Reading the hint     00:12<br>Reading the code     01:07<br>Pretending I only<br>read the hint        43:51</article><h1>Total: <strong>45:10</strong></h1><div>Thank you for learning with us.</div>'],
['TENANT COMPLAINT','<h1>My solution<br>uses <strong>O(1)</strong> space.</h1><aside>Meanwhile the recursion stack<br><br>“So do I just sleep outside?”</aside><small>Depth n. One very crowded hallway.</small>']]
const coins=s=>'<section>'+s.split(' ').map(x=>x==='+'?'+':'<i>'+x+'</i>').join('')+'</section>'
const slides=[
['Passed five.<br><strong>Failed six.</strong>', '1 3 4','Pay 6 with the fewest coins. Unlimited supply.'],
['My rule','4 + 1 + 1','Take the biggest coin that fits. I used three. Beat me.'],
['One coin<br><strong>cheaper.</strong>','3 + 3','Two coins. One is impossible because there’s no 6.'],
['Why did<br><strong>4 lose?</strong>','1 + 1','It left a remainder of 2. No single coin could cover it.'],
['The first<br><strong>failure.</strong>','1 3 4','For 1 through 5, greedy and optimal both use 1, 2, 1, 1, 2 coins.'],
['New drawer.<br><strong>Your turn.</strong>','1 4 5','Where does biggest-first waste its first coin? Show both payments.']]
for(const [j,[label,body]] of memes.entries()){
 await draw(label,body,'0'+(j+1),'CONTEST HUMOUR')
 await page.screenshot({path:'public/meme'+(j+1)+'.png'})
}
await page.setViewportSize({width:1080,height:1350})
for(const [j,[title,c,desc]] of slides.entries()){
 await draw('BREAK MY GREEDY','<h1>'+title+'</h1>'+coins(c)+'<p>'+desc+'</p>',(j+1)+' / 6','RUN IT BACK   +48H')
 await page.screenshot({path:'public/slide'+(j+1)+'.png'})
}
writeFileSync('src/visuals.json',JSON.stringify({memes:memes.map(([a,x])=>a+'. '+x.replace(/<[^>]+>/g,' ').replaceAll('&lt;','<').replace(/ +/g,' ')),slides:slides.map(([a,c,d])=>a.replace(/<[^>]+>/g,' ')+' '+c+'. '+d)}))
await page.setViewportSize({width:1080,height:1920})
for(const [j,[title,c,desc]] of [slides[0],slides[1],slides[2],['48 hours<br><strong>later.</strong>','1 4 5','New coins. Find the first amount where greedy loses.'],['Who came<br><strong>back?</strong>','?','I’d track who returns to explain. That’s my pitch for TLE.'],['From Wrong<br>Answer to<br><strong>Right<br>Community.</strong>','R B','Red Bit • Independent application']].entries()){
 await draw('THE 48H CHALLENGE','<h1 style="font-size:130px">'+title+'</h1>'+coins(c)+'<p>'+desc+'</p>',(j+1)+' / 6','RED BIT   //   SOCIAL PITCH')
 await page.screenshot({path:'review/frame'+j+'.png'})
}
await b.close()
execFileSync(ff.path,['-loglevel','error','-y','-framerate','1/3','-i','review/frame%d.png','-vf','scale=720:1280,fps=24,fade=t=in:d=0.18,fade=t=out:st=17.65:d=0.35','-threads','3','-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-movflags','+faststart','public/teaser.mp4'])
execFileSync(ff.path,['-loglevel','error','-y','-i','review/wa.png','-quality','86','public/hero.webp'])

