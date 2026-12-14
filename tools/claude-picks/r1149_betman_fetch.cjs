// R1149 (owner 12/14 16:23 "축구말고 다른종목도 모의실험 해봐줘"): reads Betman's own public round pages (schedule with odds + results)
// for past rounds, the same two endpoints the settlement relay uses, one round at a time with a pause. Read-only; writes out/ for the artifact.
const fs = require('fs');
const H = ref => ({ 'content-type': 'application/json; charset=UTF-8', accept: 'application/json, text/javascript, */*; q=0.01', 'x-requested-with': 'XMLHttpRequest', origin: 'https://www.betman.co.kr', referer: ref, 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126 Safari/537.36' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function post(u, ref, body) { for (let t = 0; t < 2; t++) { try { const r = await fetch(u, { method: 'POST', headers: H(ref), body: JSON.stringify(body), signal: AbortSignal.timeout(15000) }); if (r.ok) return await r.json(); console.log('HTTP', r.status, u); } catch (e) { console.log('ERR', String(e.message || e).slice(0, 80)); } await sleep(1500); } return null; }
(async () => {
  fs.mkdirSync('out', { recursive: true });
  const R = [];
  for (const [y, a, b] of [[25, 1, 50], [25, 112, 165], [26, 1, 50], [26, 112, 147]]) for (let i = a; i <= b; i++) R.push(String(y * 10000 + i));
  let ok = 0;
  for (const ts of R) {
    const gi = await post('https://www.betman.co.kr/buyPsblGame/gameInfoInq.do', 'https://www.betman.co.kr/main/mainPage/gamebuy/gameSlip.do?gmId=G101&gmTs=' + ts, { gmId: 'G101', gmTs: ts, gameYear: '', _sbmInfo: { debugMode: 'false' } });
    await sleep(700);
    const wr = await post('https://www.betman.co.kr/gamebuy/winrst/inqWinrstDetlBody.do', 'https://www.betman.co.kr/main/mainPage/gamebuy/winrstDetl.do?gmId=G101&gmTs=' + ts, { gmId: 'G101', gmTs: ts, _sbmInfo: { debugMode: 'false' } });
    await sleep(700);
    const n1 = gi && gi.compSchedules && Array.isArray(gi.compSchedules.datas) ? gi.compSchedules.datas.length : 0;
    console.log('ROUND', ts, 'schedule', n1, 'result', wr ? Object.keys(wr).slice(0, 8).join(',') : null);
    if (n1 || wr) { ok++; fs.writeFileSync('out/' + ts + '.json', JSON.stringify({ gi: n1 ? { keys: gi.compSchedules.keys, datas: gi.compSchedules.datas } : null, wr })); }
  }
  console.log('DONE', ok, 'of', R.length);
})();
