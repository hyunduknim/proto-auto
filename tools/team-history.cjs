const {get,zz}=require('./odds-history.cjs');
(async()=>{const r=await fetch('https://www.betman.co.kr/',{headers:{'user-agent':'Mozilla/5.0'}});const t=await r.text();console.log('HOME',r.status,t.replace(/<script[^]*?<\/script>|<style[^]*?<\/style>|<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,900));})();
