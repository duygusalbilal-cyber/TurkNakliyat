const SOFORLER=["Ahmet Yılmaz","Mehmet Kaya","Mustafa Demir","Hasan Çelik","Ali Şahin","Emre Aydın","Burak Arslan","Murat Koç"];
let state=JSON.parse(localStorage.getItem("tn_tycoon_v3"))||{
  kasa:150000,gun:1,saat:8,itibar:50,kredi:0,subeler:[34],ozetler:[],
  filo:[{id:1,ad:"BMC Tuğra #1",sofor:"Ahmet Yılmaz",model:"bmc",renk:"#dc2626",hiz:1.0,yakit:1.1,konum:34,hedef:null,ilerleme:0,odul:0,yuk:"",toplamKm:0,bakim:100}],
  kontratlar:[]
};
let oyunHizi=1,solAktif="filo",sagAktif="borsa";
function kaydet(){localStorage.setItem("tn_tycoon_v3",JSON.stringify(state));}
function toast(m){const t=document.getElementById("toast");t.innerText=m;t.style.display="block";clearTimeout(t.tm);t.tm=setTimeout(()=>t.style.display="none",3600);}

window.hesaplaSeferFinans=function(km,odul,yakitCarpan){
  const yakit=Math.round(km*11*yakitCarpan);
  const soforPay=Math.round(odul*0.12);
  const bakimPay=Math.round(km*3);
  const toplamMasraf=yakit+soforPay+bakimPay;
  const netKar=Math.max(Math.round(odul*0.45),odul-toplamMasraf);
  return {yakit,soforPay,bakimPay,toplamMasraf,netKar};
};

function kontratUret(){
  state.kontratlar=[];
  for(let i=0;i<6;i++){
    const basId=state.subeler[Math.floor(Math.random()*state.subeler.length)];
    let hedId=Math.ceil(Math.random()*81);if(hedId===basId)hedId=(basId%81)+1;
    const il1=window.ILLER[basId-1],il2=window.ILLER[hedId-1],km=window.mesafeHesapla(il1,il2);
    const odul=Math.round(km*(52+state.itibar*0.4));
    state.kontratlar.push({id:Date.now()+i,bas:basId,hed:hedId,km,odul,yuk:il1[4]});
  }
}
if(!state.kontratlar.length)kontratUret();

window.kurTycoon3D(il=>{
  if(!state.subeler.includes(il[0])){
    if(confirm(il[1]+" ilinde yeni nakliyat şubesi açılsın mı? (45.000 ₺)")){
      if(state.kasa>=45000){state.kasa-=45000;state.subeler.push(il[0]);state.itibar=Math.min(100,state.itibar+3);kontratUret();toast("🏢 "+il[1]+" Şubesi Açıldı!");cizUI();}
      else toast("❌ Yetersiz Bakiye! (45.000 ₺ Gerekli)");
    }
  }else toast("🏢 "+il[1]+" Şubesi Aktif!");
});

window.hizDegis=function(){oyunHizi=oyunHizi===1?3:(oyunHizi===3?6:1);document.getElementById("hizMod").innerText=oyunHizi+"x";};
window.sifirla=function(){if(confirm("Şirket sıfırlansın mı?")){localStorage.removeItem("tn_tycoon_v3");location.reload();}};
window.solSekme=function(s,el){solAktif=s;document.querySelectorAll("#leftPanel .tab").forEach(x=>x.classList.remove("active"));el.classList.add("active");cizUI();};
window.sagSekme=function(s,el){sagAktif=s;document.querySelectorAll("#rightPanel .tab").forEach(x=>x.classList.remove("active"));el.classList.add("active");cizUI();};

window.tirAl=function(mid){
  const m=window.TIR_MODELLER.find(x=>x.id===mid);
  if(state.kasa>=m.fiyat){
    state.kasa-=m.fiyat;
    const sf=SOFORLER[state.filo.length%SOFORLER.length];
    state.filo.push({id:Date.now(),ad:m.ad+" #"+(state.filo.length+1),sofor:sf,model:m.id,renk:m.renk,hiz:m.hiz,yakit:m.yakit,konum:state.subeler[0],hedef:null,ilerleme:0,odul:0,yuk:"",toplamKm:0,bakim:100});
    toast("🚛 "+m.ad+" ve Şoför "+sf+" Filoya Katıldı!");cizUI();
  }else toast("❌ Yetersiz Bakiye!");
};
window.tamirEt=function(tid){
  const t=state.filo.find(x=>x.id===tid);
  if(t&&state.kasa>=4000){state.kasa-=4000;t.bakim=100;toast("🔧 "+t.ad+" Bakımı Tamamlandı!");cizUI();}
};
window.seferBaslat=function(kid){
  const k=state.kontratlar.find(x=>x.id===kid);
  const bosTir=state.filo.find(t=>!t.hedef&&t.konum===k.bas&&t.bakim>20)||state.filo.find(t=>!t.hedef&&t.bakim>20);
  if(!bosTir){toast("⚠️ Uygun Boş Tır Yok!");return;}
  bosTir.konum=k.bas;bosTir.hedef=k.hed;bosTir.ilerleme=0;bosTir.odul=k.odul;bosTir.yuk=k.yuk;bosTir.toplamKm=k.km;
  state.kontratlar=state.kontratlar.filter(x=>x.id!==kid);
  if(state.kontratlar.length<4)kontratUret();
  toast("🚚 "+bosTir.ad+" ("+bosTir.sofor+") sefere çıktı!");cizUI();
};
window.krediAl=function(){state.kasa+=100000;state.kredi+=120000;toast("🏦 100.000 ₺ Ticari Kredi Çekildi!");cizUI();};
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
      const k1=window.ILLER[t.konum-1][1],k2=t.hedef?window.ILLER[t.hedef-1][1]:"Garajda";
      const fin=t.hedef?window.hesaplaSeferFinans(t.toplamKm,t.odul,t.yakit):null;
      const kalanKm=t.hedef?Math.max(1,Math.round(t.toplamKm*(1-t.ilerleme))):0;
      const kalanSaat=t.hedef?Math.max(1,Math.round(kalanKm/(78*t.hiz))):0;
      solHtml+=`<div class="card"><h4><span>${t.ad}</span><span style="color:${t.bakim>40?'#4ade80':'#ef4444'}">%${Math.round(t.bakim)} Kondisyon</span></h4>
      Şoför: <b>${t.sofor}</b> | Durum: <b style="color:${t.hedef?'#38bdf8':'#94a3b8'}">${t.hedef?'Seferde':'Müsait'}</b><br>
      Rota: <b>${k1} ➔ ${k2}</b><br>
      ${t.hedef?`İlerleme: <b>%${Math.round(t.ilerleme*100)}</b> (${kalanKm} km • ~${kalanSaat} sa)<br>Brüt: ${t.odul.toLocaleString()} ₺ | Masraf: -${fin.toplamMasraf.toLocaleString()} ₺ | Net Kâr: <b style="color:#4ade80">+${fin.netKar.toLocaleString()} ₺</b>`:`<span style="color:#94a3b8">Yük borsasından sefer ataması bekleniyor</span>`}
      ${t.bakim<95?`<button class="btnO" onclick="window.tamirEt(${t.id})">🔧 Bakım Yap (4.000 ₺)</button>`:""}
      <button class="btnB" onclick="window.surusModuAc(state.filo.find(x=>x.id===${t.id}))">🎮 TIRI KENDİN SÜR (2K PBR 3D)</button></div>`;
    });
  }else if(solAktif==="galeri"){
    window.TIR_MODELLER.forEach(m=>{
      solHtml+=`<div class="card"><h4><span>${m.ad}</span><span style="color:#4ade80">${m.fiyat.toLocaleString()} ₺</span></h4>
      Hız: <b>${m.hiz}x</b> | Yakıt: <b>${m.yakit}x</b><button class="btnG" onclick="window.tirAl('${m.id}')">SATIN AL</button></div>`;
    });
  }else{
    solHtml+=`<div class="card"><h4>81 İl Şube Ağı (${state.subeler.length}/81)</h4>Haritadan şehre tıklayarak <b>45.000 ₺</b> karşılığında yeni şube açabilirsiniz.</div>`;
    state.subeler.forEach(sid=>{const il=window.ILLER[sid-1];solHtml+=`<div class="card">🏢 <b>${String(il[0]).padStart(2,"0")} ${il[1]}</b> (${il[4]})</div>`;});
  }
  document.getElementById("solIcerik").innerHTML=solHtml;

  let sagHtml="";
  if(sagAktif==="borsa"){
    sagHtml+=`<button class="btnB" style="margin:0" onclick="kontratUret();cizUI()">🔄 Yeni İlanlar Çek</button>`;
    state.kontratlar.forEach(k=>{
      const il1=window.ILLER[k.bas-1][1],il2=window.ILLER[k.hed-1][1];
      const f=window.hesaplaSeferFinans(k.km,k.odul,1.0);
      sagHtml+=`<div class="card"><h4><span>${il1} ➔ ${il2}</span><span style="color:#4ade80">+${f.netKar.toLocaleString()} ₺ Net</span></h4>
      Yük: <b>${k.yuk}</b> | Mesafe: <b>${k.km} km</b> (Brüt: ${k.odul.toLocaleString()} ₺)<button class="btnG" onclick="window.seferBaslat(${k.id})">🚚 BOŞ TIRA SEFER VER</button></div>`;
    });
  }else{
    sagHtml+=`<div class="card"><h4>Şirket Finans & Banka</h4>
    Günlük Sabit Gider: <b style="color:#f87171">-${(state.subeler.length*2200+state.filo.length*1000).toLocaleString()} ₺</b><br>
    Banka Borcu: <b style="color:#facc15">${state.kredi.toLocaleString()} ₺</b>
    <button class="btnO" onclick="window.krediAl()">🏦 100.000 ₺ Kredi Çek</button>
    ${state.kredi>0?`<button class="btnG" onclick="window.krediOde()">💳 30.000 ₺ Borç Öde</button>`:""}</div>`;
    if(state.ozetler&&state.ozetler.length){
      sagHtml+=`<div class="card"><h4>Son Tamamlanan Seferler</h4>`+state.ozetler.slice(0,5).map(o=>`<div style="border-top:1px solid #1e293b;padding-top:4px;margin-top:4px;font-size:11.5px">${o}</div>`).join("")+`</div>`;
    }
  }
  document.getElementById("sagIcerik").innerHTML=sagHtml;
  window.guncelle3DHarita(state.subeler,state.filo);
}

setInterval(()=>{
  state.saat+=0.25*oyunHizi;
  if(state.saat>=24){state.saat=0;state.gun++;const gider=state.subeler.length*2200+state.filo.length*1000;state.kasa-=gider;toast("📅 Gün "+state.gun+" | Günlük Gider: -"+gider.toLocaleString()+" ₺");}
  state.filo.forEach(t=>{
    if(t.hedef){
      t.ilerleme+=(0.025*t.hiz*oyunHizi)*(180/t.toplamKm);
      t.bakim=Math.max(15,t.bakim-0.06*oyunHizi);
      if(t.ilerleme>=1){
        const il1=window.ILLER[t.konum-1][1],il2=window.ILLER[t.hedef-1][1];
        const fin=window.hesaplaSeferFinans(t.toplamKm,t.odul,t.yakit);
        state.kasa+=fin.netKar;state.konum=t.hedef;t.hedef=null;t.ilerleme=0;state.itibar=Math.min(100,state.itibar+1);
        const ozet=`✅ <b>${il1}➔${il2}</b> | Brüt: ${t.odul.toLocaleString()}₺ • Masraf: -${fin.toplamMasraf.toLocaleString()}₺ • Net: <b style="color:#4ade80">+${fin.netKar.toLocaleString()}₺</b>`;
        state.ozetler=state.ozetler||[];state.ozetler.unshift(ozet);
        toast(`✅ ${t.ad} Teslimat Tamam! Brüt: ${t.odul.toLocaleString()}₺ | Masraf: -${fin.toplamMasraf.toLocaleString()}₺ | Net Kâr: +${fin.netKar.toLocaleString()}₺`);
      }
    }
  });
  kaydet();cizUI();
},500);
cizUI();
