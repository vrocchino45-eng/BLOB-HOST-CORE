import {build} from 'esbuild'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {dirname,join} from 'node:path'
import {createRequire} from 'node:module'

const require=createRequire(import.meta.url)
const result=await build({entryPoints:['main.js'],format:'iife',target:'es2022',bundle:true,write:false,minify:true,legalComments:'inline'})
const js=result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
const read=file=>readFile(file,'utf8')
const css=await read('styles.css')
const license=await read(join(dirname(require.resolve('three')),'../LICENSE'))
const page=(await read('index.html'))
  .replace('<link rel="stylesheet" href="./styles.css">',()=>'<style>'+css+'</style>')
  .replace('<script type="module" src="./main.js"></script>',()=>'\n<!--\nThree.js\n'+license+'\n-->\n<script>'+js+'</script>')
if(!page.includes(js)||!page.includes(css))throw Error('Offline bundling failed')
await mkdir('dist',{recursive:true})
await writeFile('dist/BLOB_HOST_CORE_01.html',page)
console.log('Offline build ready · dist/BLOB_HOST_CORE_01.html')
