let state=JSON.parse(localStorage.getItem("tn_tycoon_v1"))||{
  kasa:150000,gun:1,saat:8,itibar:50,kredi:0,subeler:[34],
  filo:[{id:1,ad:"BMC Tuğra #1",model:"bmc",renk:"#dc2626",hiz:1.0,yakit:1.2,konum:34,hedef:null,ilerleme:0,odul:0,yuk:"",toplamKm:0,bakim:100}],
  kontratlar:[]
};
let oyunHizi=1,solAktif="filo",sagAktif="borsa";
function kaydet(){localStorage.setItem("tn_tycoon_v1",JSON.stringify(state));}
function toast(m){const t=document.getElementById("toast");t.innerText=m;t.style.display="block";clearTimeout(t.tm);t.tm=setTimeout(()=>t.style.display="none",2800);}

function kontratUret(){
  state.kontratlar=[];
  for(let i=0;i<6;i++){
    const basId=state.subeler[Math.floor(Math.random()*state.subeler.length)];
    let hedId=Math.ceil(Math.random()*81);if(hedId===basId)hedId=(basId%81)+1;
    const il1=window.ILLER[basId-1],il2=window.ILLER[hedId-1],km=window.mesafeHesapla(il1,il2);
    const odul=Math.round(km*(38+state.itibar*0.35));
    state.kontratlar.push({id:Date.now()+i,bas:basId,hed:hedId,km,odul,yuk:il1[4]});
  }
}
if(!state.kontratlar.length)kontratUret();

window.kurTycoon3D(il=>{
  if(!state.subeler.includes(il[0])){
    if(confirm(il[1]+" ilinde yeni nakliyat şubesi açılsın mı? (Maliyet: 45.000 ₺)")){
      if(state.kasa>=45000){state.kasa-=45000;state.subeler.push(il[0]);state.itibar=Math.min(100,state.itibar+3);kontratUret();toast("🏢 "+il[1]+" Şubesi Açıldı!");cizUI();}
      else toast("❌ Yetersiz Bakiye! (45.000 ₺ Gerekli)");
    }
  }else toast("🏢 "+il[1]+" Şubesi Aktif!");
});

window.hizDegis=function(){oyunHizi=oyunHizi===1?3:(oyunHizi===3?6:1);document.getElementById("hizMod").innerText=oyunHizi+"x";};
window.sifirla=function(){if(confirm("Şirket sıfırlansın mı?")){localStorage.removeItem("tn_tycoon_v1");location.reload();}};
window.solSekme=function(s,el){solAktif=s;document.querySelectorAll("#leftPanel .tab").forEach(x=>x.classList.remove("active"));el.classList.add("active");cizUI();};
window.sagSekme=function(s,el){sagAktif=s;document.querySelectorAll("#rightPanel .tab").forEach(x=>x.classList.remove("active"));el.classList.add("active");cizUI();};

window.tirAl=function(mid){
  const m=window.TIR_MODELLER.find(x=>x.id===mid);
  if(state.kasa>=m.fiyat){
    state.kasa-=m.fiyat;
    state.filo.push({id:Date.now(),ad:m.ad+" #"+(state.filo.length+1),model:m.id,renk:m.renk,hiz:m.hiz,yakit:m.yakit,konum:state.subeler[0],hedef:null,ilerleme:0,odul:0,yuk:"",toplamKm:0,bakim:100});
    toast("🚛 "+m.ad+" Filoya Katıldı!");cizUI();
  }else toast("❌ Yetersiz Bakiye!");
};
window.tamirEt=function(tid){
  const t=state.filo.find(x=>x.id===tid);
  if(t&&state.kasa>=4000){state.kasa-=4000;t.bakim=100;toast("🔧 "+t.ad+" Bakımı Yapıldı!");cizUI();}
};
window.seferBaslat=function(kid){
  const k=state.kontratlar.find(x=>x.id===kid);
  const bosTir=state.filo.find(t=>!t.hedef&&t.konum===k.bas&&t.bakim>20)||state.filo.find(t=>!t.hedef&&t.bakim>20);
  if(!bosTir){toast("⚠️ Uygun/Sağlam Boş Tır Yok! (Tamir edin veya yeni tır alın)");return;}
  bosTir.konum=k.bas;bosTir.hedef=k.hed;bosTir.ilerleme=0;bosTir.odul=k.odul;bosTir.yuk=k.yuk;bosTir.toplamKm=k.km;
  state.kontratlar=state.kontratlar.filter(x=>x.id!==kid);
  if(state.kontratlar.length<4)kontratUret();
  toast("🚚 "+bosTir.ad+" yola çıktı! ("+window.ILLER[k.bas-1][1]+" ➔ "+window.ILLER[k.hed-1][1]+")");cizUI();
};
window.krediAl=function(){state.kasa+=100000;state.kredi+=120000;toast("🏦 100.000 ₺ Kredi Çekildi! (Geri Ödeme: 120.000 ₺)");cizUI();};
window.krediOde=function(){if(state.kasa>=30000&&state.kredi>0){const od=Math.min(30000,state.kredi);state.kasa-=od;state.kredi-=od;toast("✅ 30.000 ₺ Kredi Borcu Ödendi!");cizUI();}};

function cizUI(){
  document.getElementById("kasa").innerText=Math.round(state.kasa).toLocaleString("tr-TR");
  document.getElementById("gun").innerText=state.gun;
  document.getElementById("saat").innerText=String(Math.floor(state.saat)).padStart(2,"0")+":00";
  document.getElementById("subeSayi").innerText=state.subeler.length;
  document.getElementById("filoSayi").innerText=state.filo.length;
  document.getElementById("itibar").innerText=state.itibar;

  let solHtml="";
  if(solAktif==="filo"){
    state.filo.forEach(t=>{
      const k1=window.ILLER[t.konum-1][1],k2=t.hedef?window.ILLER[t.hedef-1][1]:"Garajda Bekliyor";
      solHtml+=`<div class="card"><h4><span>${t.ad}</span><span style="color:${t.bakim>40?'#4ade80':'#ef4444'}">Kondisyon: %${Math.round(t.bakim)}</span></h4>
      Konum: <b>${k1}</b> ➔ <b>${k2}</b><br>${t.hedef?`Yük: ${t.yuk} (%${Math.round(t.ilerleme*100)}) | Kazanç: <b>${t.odul.toLocaleString()} ₺</b>`:`<span style="color:#94a3b8">Sefer ataması bekleniyor</span>`}
      ${t.bakim<95?`<button class="btnO" onclick="window.tamirEt(${t.id})">🔧 Bakım Yap (4.000 ₺)</button>`:""}</div>`;
    });
  }else if(solAktif==="galeri"){
    window.TIR_MODELLER.forEach(m=>{
      solHtml+=`<div class="card"><h4><span>${m.ad}</span><span style="color:#4ade80">${m.fiyat.toLocaleString()} ₺</span></h4>
      Hız Çarpanı: <b>${m.hiz}x</b> | Yakıt Tüketimi: <b>${m.yakit}x</b><button class="btnG" onclick="window.tirAl('${m.id}')">SATIN AL</button></div>`;
    });
  }else{
    solHtml+=`<div class="card"><h4>81 İl Şube Ağı (${state.subeler.length}/81)</h4>3D haritada mavi şehir noktalarına tıklayarak <b>45.000 ₺</b> karşılığında yeni şube açabilir ve o ilden yüksek kazançlı kontratlar alabilirsiniz.</div>`;
    state.subeler.forEach(sid=>{const il=window.ILLER[sid-1];solHtml+=`<div class="card">🏢 <b>${String(il[0]).padStart(2,"0")} ${il[1]} Şubesi</b> (${il[4]} Merkezi)</div>`;});
  }
  document.getElementById("solIcerik").innerHTML=solHtml;

  let sagHtml="";
  if(sagAktif==="borsa"){
    sagHtml+=`<button class="btnB" style="margin:0" onclick="kontratUret();cizUI()">🔄 Yeni Yük İlanları Çek</button>`;
    state.kontratlar.forEach(k=>{
      const il1=window.ILLER[k.bas-1][1],il2=window.ILLER[k.hed-1][1];
      sagHtml+=`<div class="card"><h4><span>${il1} ➔ ${il2}</span><span style="color:#4ade80">+${k.odul.toLocaleString()} ₺</span></h4>
      Yük: <b>${k.yuk}</b> | Mesafe: <b>${k.km} km</b><button class="btnG" onclick="window.seferBaslat(${k.id})">🚚 BOŞ TIRA SEFER VER</button></div>`;
    });
  }else{
    sagHtml+=`<div class="card"><h4>Şirket Finans & Banka</h4>
    Günlük Sabit Gider (Şube + Personel): <b style="color:#f87171">-${(state.subeler.length*2500 + state.filo.length*1200).toLocaleString()} ₺</b><br>
    Mevcut Banka Borcu: <b style="color:#facc15">${state.kredi.toLocaleString()} ₺</b>
    <button class="btnO" onclick="window.krediAl()">🏦 100.000 ₺ Ticari Kredi Çek</button>
    ${state.kredi>0?`<button class="btnG" onclick="window.krediOde()">💳 30.000 ₺ Borç Öde</button>`:""}</div>`;
  }
  document.getElementById("sagIcerik").innerHTML=sagHtml;
  window.guncelle3DHarita(state.subeler,state.filo);
}

setInterval(()=>{
  state.saat+=0.25*oyunHizi;
  if(state.saat>=24){
    state.saat=0;state.gun++;
    const gider=state.subeler.length*2500+state.filo.length*1200;
    state.kasa-=gider;
    toast("📅 Gün "+state.gun+" | Günlük Şube & Maaş Gideri: -"+gider.toLocaleString()+" ₺");
  }
  state.filo.forEach(t=>{
    if(t.hedef){
      t.ilerleme+=(0.025*t.hiz*oyunHizi)*(180/t.toplamKm);
      t.bakim=Math.max(10,t.bakim-0.08*oyunHizi);
      if(t.ilerleme>=1){
        const yakitGider=Math.round(t.toplamKm*4.5*t.yakit);
        const net=t.odul-yakitGider;
        state.kasa+=net;state.konum=t.hedef;t.hedef=null;t.ilerleme=0;
        state.itibar=Math.min(100,state.itibar+1);
        toast("✅ "+t.ad+" teslimatı tamamladı! Net Kâr: +"+net.toLocaleString()+" ₺");
      }
    }
  });
  kaydet();cizUI();
},500);
cizUI();
