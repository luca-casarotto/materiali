// Per ogni valore numerico con fonte Lefteri controlla che i numeri compaiano nel testo della pagina citata.
const fs=require('fs'),path=require('path');
const T=fs.readFileSync(require('path').join(__dirname,'..','fonti','lefteri','lefteri.txt'),'utf8').split('\f');
const norm=s=>s.replace(/\s+/g,' ');
let ok=0,ko=[];
for(const f of fs.readdirSync('dati').filter(f=>f.endsWith('.json'))){
  const d=JSON.parse(fs.readFileSync('dati/'+f,'utf8'));
  JSON.stringify(d,(k,v)=>{
    if(v&&typeof v==='object'&&v.fonte&&v.fonte.libro==='lefteri'&&/\d/.test(String(v.v))){
      const pp=String(v.fonte.pagina).split(/[,-]/).map(Number);
      const pagine=[];for(let p=pp[0];p<=pp[pp.length-1];p++)pagine.push(p);
      const testo=norm(pagine.map(p=>T[p]||'').join(' '));
      const nums=String(v.v).replace(/−/g,'-').match(/\d+(?:,\d+)?/g);
      const manca=nums.filter(n=>{
        const en=n.replace(',','.'); const migl=n.length>3&&!n.includes(',')?n.replace(/\B(?=(\d{3})+(?!\d))/g,','):null;
        return !(testo.includes(en)||(migl&&testo.includes(migl))||testo.includes(n));
      });
      if(manca.length)ko.push(`${f}: "${v.v}" ${v.u||''} p.${v.fonte.pagina} → non trovati: ${manca.join(', ')}`);else ok++;
    }
    return v;
  });
}
console.log('trovati:',ok);console.log(ko.join('\n')||'nessuna discrepanza');
