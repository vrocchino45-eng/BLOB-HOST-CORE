import {registerHooks} from 'node:module';
const phase = code => `console.log('[PF11]'+JSON.stringify({phase:'${code}',ms:performance.now(),cpu:process.cpuUsage(),rss:process.memoryUsage().rss}));`;
registerHooks({
  load(url, context, nextLoad) {
    const result = nextLoad(url, context);
    if (!url.endsWith('/BLOB_BOT_SERIES1/cases/browser.mjs')) return result;
    let source = typeof result.source === 'string' ? result.source : Buffer.from(result.source).toString('utf8');
    function replace(old,next) {
      if (!source.includes(old)) throw new Error('PF11 source witness moved: '+old);
      source = source.replace(old,next);
    }
    replace('let server,browser;const errors=[];let page;', 'let server,browser;const errors=[];let page;'+phase('script-start'));
    replace("createServer({root,server:", "createServer({root,cacheDir:process.env.BLOB_PF11_CACHE,server:");
    replace("const response=await route.fetch();await route.fulfill({response,body:(await response.text())",
      phase('main-fetch-start')+"const response=await route.fetch();"+phase('main-response-received')+"await route.fulfill({response,body:(await response.text())");
    replace('await server.listen();const port=', 'await server.listen();'+phase('vite-ready')+'const port=');
    replace('try{browser=await chromium.launch(', 'try{'+phase('browser-request')+'browser=await chromium.launch(');
    replace("page=await browser.newPage({viewport:{width:960,height:540}});",phase('browser-ready')+"page=await browser.newPage({viewport:{width:960,height:540}});"+phase('page-ready'));
    replace(" await page.goto(`http", phase('navigation-start')+" await page.goto(`http");
    replace("});await page.waitForFunction(()=>window.__BLOB_D11C_PROBE__,{timeout:45000});",
      "});"+phase('network-idle')+"await page.waitForFunction(()=>window.__BLOB_D11C_PROBE__,{timeout:45000});"+phase('application-probe-ready'));
    replace("  for(const [slot,cell] of [[3,", phase('mount-replay-start')+"  for(const [slot,cell] of [[3,");
    replace("  detail=await page.evaluate(async()=>{const {auditConnections}=",phase('assertion-execution')+"  detail=await page.evaluate(async()=>{const {auditConnections}=");
    replace('  assert.equal(detail.summary.passed,18);',phase('assertion-results')+'  assert.equal(detail.summary.passed,18);');
    replace("}catch(e){console.error(e.stack??String(e));if(page)", "}catch(e){"+phase('failure')+"console.error(e.stack??String(e));if(page)");
    return {...result, source};
  }
});
