const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:100},deviceScaleFactor:2});
for(const n of ['flow','balance']){await p.goto('file://'+__dirname+'/'+n+'.html');await p.screenshot({path:__dirname+'/'+n+'.png',fullPage:true});}await b.close();})();
