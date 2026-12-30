// Sound: playing the recordings, recording the learner, and the calls to the voice service.
const HOST = /(^|\.)zhauyoung\.com$/.test(location.hostname) ? 'https://zhaoyang.fr' : '';
const API = (new URLSearchParams(location.search).get('api') ?? HOST + '/guides/tous-les-jours') + '/api/';
let now = null, nowBtn = null;
export function stop() { if (now) { now.pause(); now = null; } nowBtn?.classList.remove('on'); nowBtn = null; }
export function play(src, { btn, slow } = {}) {
  stop(); const a = new Audio(src); now = a; nowBtn = btn; btn?.classList.add('on'); a.preservesPitch = true; a.playbackRate = slow ? .72 : 1;
  return new Promise(ok => { const end = v => { if (now === a) { now = null; btn?.classList.remove('on'); } ok(v); }; a.onended = () => end(true); a.onerror = a.onpause = () => end(false); a.play().catch(() => end(false)); });
}
export const code = { get: () => localStorage.getItem('tlj-code') || '', set: v => v ? localStorage.setItem('tlj-code', v) : localStorage.removeItem('tlj-code') };
export async function call(name, data, raw) {
  let r; try { r = await fetch(API + name, { method: 'POST', headers: { 'content-type': 'application/json', 'x-code': code.get() }, body: JSON.stringify(data) }); } catch { throw new Error('reseau'); }
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).erreur || 'panne'); return raw ? r : r.json();
}
export const WHY = { micro: '无法使用麦克风。请在浏览器中允许本站使用麦克风，然后重试。', silence: '没有收到声音。请检查麦克风，然后重新录音。', court: '录音过短，请重新录音。', long: '录音过长，请分成短句。', reseau: '网络连接失败，请重试。', trop: '操作过于频繁，请一分钟后重试。', code: '访问码不正确。', plafond: '今天的使用额度已用完，请明天再来。', mot: '句中有词典未收录的词，暂时无法检查发音。', panne: '服务暂时不可用，请稍后重试。', modele: '服务暂时不可用，请稍后重试。' };
// ---- microphone: stops by itself after a pause ----
let ctx = null;
export async function record({ onlevel, max = 20, pause = 1500 } = {}) {
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }); } catch { throw new Error('micro'); }
  ctx ??= new (window.AudioContext || window.webkitAudioContext)(); await ctx.resume();
  const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm'].find(t => MediaRecorder.isTypeSupported?.(t)), rec = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 96000 } : {}), parts = [];
  const an = ctx.createAnalyser(), node = ctx.createMediaStreamSource(stream), buf = new Float32Array(1024); an.fftSize = 1024; node.connect(an);
  const t0 = performance.now(); let floor = .01, spoke = 0, last = t0, timer;
  const done = new Promise((ok, no) => {
    rec.ondataavailable = e => e.data.size && parts.push(e.data);
    rec.onstop = async () => { clearInterval(timer); node.disconnect(); stream.getTracks().forEach(t => t.stop()); try { ok(await toPcm(new Blob(parts, { type: rec.mimeType }))); } catch { no(new Error('silence')); } };
  });
  const end = () => rec.state !== 'inactive' && rec.stop(); rec.start(250);
  timer = setInterval(() => {
    an.getFloatTimeDomainData(buf); const v = Math.sqrt(buf.reduce((s, x) => s + x * x, 0) / buf.length), t = performance.now(); if (t - t0 < 250) floor = Math.max(.004, Math.min(.02, v)); onlevel?.(v);
    if (v > floor * 2.5 + .006) { spoke += 60; last = t; } if ((spoke > 240 && t - last > pause) || t - t0 > max * 1000) end();
  }, 60);
  return { stop: end, done };
}
async function toPcm(blob) {
  const b = await ctx.decodeAudioData(await blob.arrayBuffer()), o = new OfflineAudioContext(1, Math.ceil(b.duration * 16000), 16000), s = o.createBufferSource(); s.buffer = b; s.connect(o.destination); s.start();
  const f = (await o.startRendering()).getChannelData(0), i = new Int16Array(f.length); for (let k = 0; k < f.length; k++) i[k] = Math.max(-1, Math.min(1, f[k])) * 32767;
  const u = new Uint8Array(i.buffer); let t = ''; for (let k = 0; k < u.length; k += 32768) t += String.fromCharCode(...u.subarray(k, k + 32768)); return { son: btoa(t), url: URL.createObjectURL(blob) };
}
