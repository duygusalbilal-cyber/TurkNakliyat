window.TR_RADYOLAR=[
  {ad:"📻 Kral FM (Arabesk & Damar)",url:"https://radyotvonline.com",mp3:"https://radyotvonline.com"},
  {ad:"📻 TRT FM (Türkçe Pop & Nostalji)",url:"https://radyotvonline.net"},
  {ad:"📻 Alem FM (Uzun Yol Hit)",url:"https://radyotvonline.com"},
  {ad:"📻 PowerTürk FM (Türkçe Pop)",url:"https://powerapp.com.tr"},
  {ad:"📻 Süper FM (Yol Şarkıları)",url:"https://streamtheworld.com"},
  {ad:"🎶 Uzun Yol Enstrümantal (Çevrimdışı)",url:"assets/yol_muzigi.mp3"}
];
window.radyoAudio=new Audio();window.radyoAudio.volume=0.55;window.radyoCalıyor=false;window.aktifRadyoIdx=0;

window.kurTurkRadyo=function(){
  if(document.getElementById("trRadioBox"))return;
  const box=document.createElement("div");box.id="trRadioBox";
  box.style.cssText="position:fixed;bottom:14px;left:50%;transform:translateX(-50%);background:rgba(10,16,28,0.95);border:1px solid #38bdf8;border-radius:12px;padding:8px 16px;display:flex;align-items:center;gap:10px;z-index:120;box-shadow:0 8px 25px rgba(0,0,0,0.7)";
  box.innerHTML=`<span style="color:#facc15;font-weight:bold;font-size:12.5px">🎵 YOL TEYBİ</span>
    <select id="radyoSec" style="width:225px;margin:0;padding:5px;background:#0f172a;color:#fff;border:1px solid #334155" onchange="window.radyoDegis(this.value)">
      ${window.TR_RADYOLAR.map((r,i)=>`<option value="${i}">${r.ad}</option>`).join("")}
    </select>
    <button id="radyoBtn" class="btnG" style="width:auto;margin:0;padding:6px 12px" onclick="window.radyoToggle()">▶ ÇAL</button>
    <input type="range" min="0" max="1" step="0.05" value="0.55" style="width:70px;cursor:pointer" oninput="window.radyoAudio.volume=this.value">`;
  document.body.appendChild(box);
};

window.radyoDegis=function(idx){
  window.aktifRadyoIdx=parseInt(idx);
  const r=window.TR_RADYOLAR[window.aktifRadyoIdx];
  window.radyoAudio.src=r.url;
  window.radyoAudio.play().then(()=>{
    window.radyoCalıyor=true;document.getElementById("radyoBtn").innerText="⏸ DURDUR";
  }).catch(()=>{
    window.radyoAudio.src="assets/yol_muzigi.mp3";window.radyoAudio.loop=true;
    window.radyoAudio.play().catch(()=>{});
    window.radyoCalıyor=true;document.getElementById("radyoBtn").innerText="⏸ DURDUR";
  });
};

window.radyoToggle=function(){
  if(!window.radyoCalıyor){window.radyoDegis(window.aktifRadyoIdx);}
  else{window.radyoAudio.pause();window.radyoCalıyor=false;document.getElementById("radyoBtn").innerText="▶ ÇAL";}
};
window.addEventListener("load",window.kurTurkRadyo);
