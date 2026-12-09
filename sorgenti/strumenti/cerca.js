// Uso: node strumenti/cerca.js "regex1" "regex2" ...  -> pagine del LIBRO Del Curto dove compare ogni termine
const fs=require('fs'),path=require('path');const dir=path.join(__dirname,'..','fonti','delcurto');
const map={};for(const l of fs.readFileSync(path.join(dir,'mappa-pagine.csv'),'utf8').trim().split('\n').slice(1)){const[a,b]=l.split(',');map[+a]=b;}
const txt={};for(let p=16;p<=420;p++)txt[p]=fs.readFileSync(path.join(dir,`p${String(p).padStart(3,'0')}.txt`),'utf8');
for(const t of process.argv.slice(2)){const re=new RegExp(t,'i');const hits=[];for(const p in txt)if(re.test(txt[p]))hits.push(map[p]);console.log(`${t} [${hits.length}]: ${hits.slice(0,30).join(' ')}`);}
