const fs=require('fs'),cp=require('child_process');
const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=src.indexOf('const INDEX=`');let i=a+13;
while(true){const c=src[i];if(c==='\\'){i+=2;continue}if(c==='`')break;i++}
let H;try{H=new Function('return '+src.slice(a+12,i+1))()}catch(e){console.log('eval err',e.message);process.exit(1)}
const re=/<script>([\s\S]*?)<\/script>/g;let m,k=0;
while((m=re.exec(H))){fs.writeFileSync('/tmp/ps'+k+'.js',m[1]);try{cp.execSync('node --check /tmp/ps'+k+'.js',{stdio:'pipe'});console.log(k,'ok',m[1].length)}catch(e){console.log(k,'ERR',String(e.stderr).slice(0,600));process.exitCode=1}k++}
