window.tesisAl=function(tid){const ts=window.TESIS_YUKSELTMELERI.find(x=>x.id===tid);state.tesisler=state.tesisler||{};if(ts&&!state.tesisler[tid]&&state.kasa>=ts.fiyat){state.kasa-=ts.fiyat;state.tesisler[tid]=true;kayitEkle("🏭 "+ts.ad,-ts.fiyat);toast("🏭 "+ts.ad+" Kuruldu!");cizUI();}else toast("❌ Yetersiz Bakiye veya Zaten Kurulu!");};
const DINAMIK_OLAYLAR=[
  {ad:"⚡ Erken Teslimat Koridoru",h:1.25,m:-1200,itibar:1},
  {ad:"⚖️ Kantar & Gişe Kontrolü",h:0.92,m:550,itibar:0},
  {ad:"🌧️ Sağanak Yağış Geçişi",h:0.78,m:300,itibar:0},
  {ad:"☕ Zorunlu Vardiya Molası",h:0.84,m:250,itibar:0},
  {ad:"🚧 Yol Çalışması Gecikmesi",h:0.74,m:450,itibar:0}
];
let state=JSON.parse(localStorage.getItem("tn_tycoon_v5"))||{
  kasa:150000,gun:1,saat:8,itibar:50,kredi:0,subeler:[34],defter:[],
  sicil:{toplamSefer:0,toplamKm:0,enKarliHat:"Henüz Yok",enYuksekKar:0},
  filo:[{id:1,ad:"BMC Tuğra #1",soforIdx:0,model:"bmc",renk:"#dc2626",dorse:"frigo",hiz:1,yakit:1.1,konum:34,hedef:null,ilerleme:0,odul:0,yuk:"",agirlik:1,toplamKm:0,bakim:100,enerji:100,olay:"",olayMasraf:0,hizCarp:1,sonKar:0}],
  kontratlar:[]
};
let oyunHizi=1,solAktif="filo",sagAktif="borsa";
function kaydet(){localStorage.setItem("tn_tycoon_v5",JSON.stringify(state));}
function toast(m){const t=document.getElementById("toast");t.innerText=m;t.style.display="block";clearTimeout(t.tm);t.tm=setTimeout(()=>t.style.display="none",4000);}
function kayitEkle(metin,tutar){state.defter.unshift({gun:state.gun,metin,tutar});if(state.defter.length>15)state.defter.pop();}
function bolgeTipiBul(id){return window.LIMAN_ILLER.includes(id)?"liman":(window.SANAYI_ILLER.includes(id)?"sanayi":"tarim");}

window.hesaplaSeferFinans=function(km,odul,t,agirlik,olayMasraf){
  const sf=window.SOFOR_HAVUZU[t.soforIdx||0];
  const dorseObj=window.DORSE_TIPLERI.find(d=>d.id===(t.dorse||"frigo"))||window.DORSE_TIPLERI[0];
  const depoBonus=(state.tesisler&&state.tesisler.sogukDepo&&t.dorse==="frigo")?1.25:1.0;const brut=Math.round(odul*dorseObj.carpan*depoBonus*(olayMasraf<0?1.08:1));
  const yakitInd=(state.tesisler&&state.tesisler.yakitTanki)?0.8:1.0;const yakit=Math.round(km*10.2*t.yakit*sf.yakitBonus*(agirlik||1)*yakitInd);
  const soforPay=Math.round(brut*0.11);
  const bakimPay=t.bakim<35?Math.round(brut*0.25):Math.round(km*2.2/sf.hasarKoruma);
  const netOlay=Math.max(0,olayMasraf||0);
  const toplamMasraf=yakit+soforPay+bakimPay+netOlay;
  return {brut,yakit,soforPay,bakimPay,toplamMasraf,netKar:brut-toplamMasraf};
};

function kontratUret(){
  state.kontratlar=[];
  const havuz=[...new Set([...state.subeler,...state.filo.filter(t=>!t.hedef).map(t=>t.konum)])];
  for(let i=0;i<7;i++){
    const b=havuz[i%havuz.length];let h=Math.ceil(Math.random()*81);if(h===b)h=(b%81)+1;
    const i1=window.ILLER[b-1],i2=window.ILLER[h-1],km=window.mesafeHesapla(i1,i2);
    const bolge=bolgeTipiBul(b),liste=window.SEKTOR_YUKLER[bolge],yt=liste[Math.floor(Math.random()*liste.length)];
    const subeBonus=state.subeler.includes(b)?1.12:1.0,acil=Math.random()>0.72;
    const odul=Math.round(km*(46+state.itibar*0.35)*yt.c*subeBonus*(acil?1.18:1));
    state.kontratlar.push({id:Date.now()+i,bas:b,hed:h,km,odul,yuk:yt.ad,agirlik:yt.a,acil,bolge});
  }
}
if(!state.kontratlar.length)kontratUret();

window.kurTycoon3D(il=>{
  if(!state.subeler.includes(il[0])){
    if(confirm(il[1]+" ("+bolgeTipiBul(il[0]).toUpperCase()+" Bölgesi) şubesi açılsın mı? (45.000 ₺)\nAvantaj: +%12 yüksek navlunlu bölgesel ilanlar ve %20 indirimli servis.")){
      if(state.kasa>=45000){state.kasa-=45000;state.subeler.push(il[0]);state.itibar=Math.min(100,state.itibar+3);kayitEkle("🏢 "+il[1]+" Şubesi",-45000);kontratUret();toast("🏢 "+il[1]+" Şubesi Açıldı!");cizUI();}
      else toast("❌ Yetersiz Bakiye!");
    }
  }else toast("🏢 "+il[1]+" Şubesi Aktif!");
});
window.hizDegis=function(){oyunHizi=oyunHizi===1?2:(oyunHizi===2?4:1);document.getElementById("hizMod").innerText=oyunHizi+"x";};
window.sifirla=function(){if(confirm("Şirket verileri sıfırlansın mı?")){localStorage.removeItem("tn_tycoon_v5");location.reload();}};
window.solSekme=function(s,el){solAktif=s;document.querySelectorAll("#leftPanel .tab").forEach(x=>x.classList.remove("active"));el.classList.add("active");cizUI();};
window.sagSekme=function(s,el){sagAktif=s;document.querySelectorAll("#rightPanel .tab").forEach(x=>x.classList.remove("active"));el.classList.add("active");cizUI();};
window.renkDegis=function(tid,r){const t=state.filo.find(x=>x.id===tid);if(t){t.renk=r;kaydet();cizUI();}};
window.dorseSec=function(tid,d){const t=state.filo.find(x=>x.id===tid);if(t){t.dorse=d;kaydet();cizUI();}};
window.dinlendir=function(tid){const t=state.filo.find(x=>x.id===tid);if(t&&!t.hedef){t.enerji=100;toast("☕ Şoför dinlendi, enerji %100!");cizUI();}};
window.tirAl=function(mid){const m=window.TIR_MODELLER.find(x=>x.id===mid);if(state.kasa>=m.fiyat){state.kasa-=m.fiyat;const sIdx=state.filo.length%window.SOFOR_HAVUZU.length;state.filo.push({id:Date.now(),ad:m.ad+" #"+(state.filo.length+1),soforIdx:sIdx,model:m.id,renk:m.renk,dorse:"frigo",hiz:m.hiz,yakit:m.yakit,konum:state.subeler[0],hedef:null,ilerleme:0,odul:0,yuk:"",agirlik:1,toplamKm:0,bakim:100,enerji:100,olay:"",olayMasraf:0,hizCarp:1,sonKar:0});kayitEkle("🚛 "+m.ad,-m.fiyat);kontratUret();toast("🚛 "+m.ad+" ("+window.SOFOR_HAVUZU[sIdx].ad+") Alındı!");cizUI();}else toast("❌ Yetersiz Bakiye!");};
window.tamirEt=function(tid){const t=state.filo.find(x=>x.id===tid),bed=state.subeler.includes(t.konum)?3200:4000;if(t&&state.kasa>=bed){state.kasa-=bed;t.bakim=100;kayitEkle("🔧 "+t.ad+" Bakımı",-bed);toast("🔧 Bakım Tamamlandı!");cizUI();}};
window.seferBaslat=function(kid){const k=state.kontratlar.find(x=>x.id===kid),bt=state.filo.find(t=>!t.hedef&&t.konum===k.bas&&t.bakim>15)||state.filo.find(t=>!t.hedef&&t.bakim>15);if(!bt){toast("⚠️ Uygun Boş Tır Yok!");return;}bt.konum=k.bas;bt.hedef=k.hed;bt.ilerleme=0;bt.odul=k.odul;bt.yuk=k.yuk;bt.agirlik=k.agirlik;bt.toplamKm=k.km;bt.olay="";bt.olayMasraf=0;bt.hizCarp=1;state.kontratlar=state.kontratlar.filter(x=>x.id!==kid);if(state.kontratlar.length<4)kontratUret();toast("🚚 "+bt.ad+" yola çıktı!");cizUI();};
window.krediAl=function(){state.kasa+=100000;state.kredi+=115000;kayitEkle("🏦 Kredi Çekildi",100000);toast("🏦 100.000 ₺ Kredi Alındı!");cizUI();};
window.krediOde=function(){if(state.kasa>=25000&&state.kredi>0){const od=Math.min(25000,state.kredi);state.kasa-=od;state.kredi-=od;kayitEkle("💳 Kredi Ödendi",-od);toast("✅ "+od.toLocaleString()+" ₺ Ödendi!");cizUI();}};

function cizUI(){
  document.getElementById("kasa").innerText=Math.round(state.kasa).toLocaleString("tr-TR");document.getElementById("gun").innerText=state.gun;document.getElementById("saat").innerText=String(Math.floor(state.saat)).padStart(2,"0")+":00";document.getElementById("subeSayi").innerText=state.subeler.length;document.getElementById("filoSayi").innerText=state.filo.length;document.getElementById("itibar").innerText=state.itibar;
  let sh="";if(solAktif==="filo"){state.filo.forEach(t=>{const sf=window.SOFOR_HAVUZU[t.soforIdx||0],k1=window.ILLER[t.konum-1][1],k2=t.hedef?window.ILLER[t.hedef-1][1]:"Müsait",fin=t.hedef?window.hesaplaSeferFinans(t.toplamKm,t.odul,t,t.agirlik,t.olayMasraf):null,kKm=t.hedef?Math.max(1,Math.round(t.toplamKm*(1-t.ilerleme))):0,bed=state.subeler.includes(t.konum)?3200:4000;
    sh+=`<div class="card"><h4><span>${t.ad}</span><span style="color:${t.bakim>45?'#4ade80':'#ef4444'}">%${Math.round(t.bakim)} Kondisyon</span></h4>
    Şoför: <b>${sf.ad}</b> <span style="color:#38bdf8">[${sf.yetenek}]</span><br>
    Enerji: <b>%${Math.round(t.enerji??100)}</b> | Konum: <b>${k1}</b><br>
    ${t.hedef?`Hedef: <b>${k2}</b> (${t.yuk}) • <b>%${Math.round(t.ilerleme*100)}</b> (${kKm} km)<br>${t.olay?`<span style="color:#facc15">${t.olay}</span><br>`:""}Brüt: ${fin.brut.toLocaleString()}₺ | Net: <b style="color:${fin.netKar>=0?'#4ade80':'#ef4444'}">${fin.netKar>=0?'+':''}${fin.netKar.toLocaleString()}₺</b>`
    :`<div style="display:flex;gap:4px;margin-top:4px"><select style="margin:0;padding:4px" onchange="window.renkDegis(${t.id},this.value)"><option value="#dc2626" ${t.renk==="#dc2626"?"selected":""}>Renk: Kırmızı</option><option value="#1d4ed8" ${t.renk==="#1d4ed8"?"selected":""}>Renk: Mavi</option><option value="#18181b" ${t.renk==="#18181b"?"selected":""}>Renk: Siyah</option><option value="#facc15" ${t.renk==="#facc15"?"selected":""}>Renk: Sarı</option></select><select style="margin:0;padding:4px" onchange="window.dorseSec(${t.id},this.value)">${window.DORSE_TIPLERI.map(d=>`<option value="${d.id}" ${t.dorse===d.id?"selected":""}>${d.ad}</option>`).join("")}</select></div>`}
    <div style="display:flex;gap:4px">${t.bakim<95?`<button class="btnO" onclick="window.tamirEt(${t.id})">🔧 Bakım (${bed}₺)</button>`:""}${!t.hedef&&(t.enerji??100)<85?`<button class="btnG" onclick="window.dinlendir(${t.id})">☕ Mola</button>`:""}</div>
    ${window.surusModuAc?`<button class="btnB" onclick="window.surusModuAc(state.filo.find(x=>x.id===${t.id}))">🎮 TIRI KENDİN SÜR (3D)</button>`:""}</div>`;});}
  else if(solAktif==="galeri"){window.TIR_MODELLER.forEach(m=>{sh+=`<div class="card"><h4><span>${m.ad}</span><span style="color:#4ade80">${m.fiyat.toLocaleString()} ₺</span></h4>Hız: <b>${m.hiz}x</b> | Yakıt: <b>${m.yakit}x</b><button class="btnG" onclick="window.tirAl('${m.id}')">SATIN AL</button></div>`;});}
  else{sh+=`<div class="card"><h4>81 İl Şube & Sicil Özeti</h4>Şube: <b>${state.subeler.length}/81</b> | Toplam Sefer: <b>${state.sicil.toplamSefer}</b><br>Toplam Yol: <b>${state.sicil.toplamKm.toLocaleString()} km</b><br>En Kârlı Hat: <b style="color:#facc15">${state.sicil.enKarliHat}</b></div>`;state.subeler.forEach(s=>{const i=window.ILLER[s-1];sh+=`<div class="card">🏢 <b>${String(i[0]).padStart(2,"0")} ${i[1]}</b> (${bolgeTipiBul(s).toUpperCase()} Merkezi)</div>`;});}
  document.getElementById("solIcerik").innerHTML=sh;
  let sg="";if(sagAktif==="borsa"){sg+=`<button class="btnB" style="margin:0" onclick="kontratUret();cizUI()">🔄 Bölgesel İlanları Yenile</button>`;state.kontratlar.forEach(k=>{const i1=window.ILLER[k.bas-1][1],i2=window.ILLER[k.hed-1][1],f=window.hesaplaSeferFinans(k.km,k.odul,state.filo[0],k.agirlik,0);sg+=`<div class="card"><h4><span>${i1} ➔ ${i2} ${k.acil?'<span style="color:#facc15">[ACİL]</span>':''}</span><span style="color:#4ade80">+${f.netKar.toLocaleString()}₺</span></h4>Sektör: <b>${k.yuk}</b> | <b>${k.km} km</b><button class="btnG" onclick="window.seferBaslat(${k.id})">🚚 BOŞ TIRA SEFER VER</button></div>`;});}
  else{const gg=state.subeler.length*2000+state.filo.length*900;sg+=`<div class="card"><h4>Finans, Banka & Sicil</h4>Günlük Gider: <b style="color:#f87171">-${gg.toLocaleString()}₺</b> | Borç: <b style="color:#facc15">${state.kredi.toLocaleString()}₺</b><br>Tamamlanan Sefer: <b>${state.sicil.toplamSefer}</b> • Yol: <b>${state.sicil.toplamKm.toLocaleString()} km</b><button class="btnO" onclick="window.krediAl()">🏦 100.000 ₺ Kredi Çek</button>${state.kredi>0?`<button class="btnG" onclick="window.krediOde()">💳 25.000 ₺ Öde</button>`:""}</div>`;sg+=`<div class="card"><h4>🏭 Lojistik Tesis Yatırımları</h4>`+window.TESIS_YUKSELTMELERI.map(ts=>`<div style="border-top:1px solid #1e293b;padding-top:5px;margin-top:5px"><b>${ts.ad}</b> (${ts.fiyat.toLocaleString()}₺)<br><span style="color:#94a3b8;font-size:11px">${ts.aciklama}</span>${state.tesisler&&state.tesisler[ts.id]?`<div style="color:#4ade80;font-weight:bold;margin-top:3px">✅ AKTİF</div>`:`<button class="btnG" onclick="window.tesisAl(\x27${ts.id}\x27)">TESİSİ KUR</button>`}</div>`).join("")+`</div><div class="card"><h4>🏆 Sektör Liderlik Tablosu</h4><div style="color:#4ade80;font-weight:bold">1. Senin Şirketin: ${Math.round(state.kasa).toLocaleString()}₺ (${state.filo.length} Tır)</div>`+window.RAKIP_SIRKETLER.map(r=>`<div style="font-size:11.5px;margin-top:3px">• ${r.ad}: <b>${r.sermaye.toLocaleString()}₺</b> (${r.filo} Tır)</div>`).join("")+`</div>`;if(state.defter.length)sg+=`<div class="card"><h4>Kasa Defteri</h4>`+state.defter.slice(0,6).map(d=>`<div style="display:flex;justify-content:space-between;border-top:1px solid #1e293b;padding-top:4px;margin-top:4px;font-size:11px"><span>G${d.gun}: ${d.metin}</span><b style="color:${d.tutar>=0?'#4ade80':'#f87171'}">${d.tutar>=0?'+':''}${d.tutar.toLocaleString()}₺</b></div>`).join("")+`</div>`;}
  document.getElementById("sagIcerik").innerHTML=sg;if(window.rakipSimulasyon)window.rakipSimulasyon(state);window.guncelle3DHarita(state.subeler,state.filo);
}

setInterval(()=>{state.saat+=0.25*oyunHizi;if(state.saat>=24){state.saat=0;state.gun++;const g=state.subeler.length*2000+state.filo.length*900;state.kasa-=g;kayitEkle("📅 Günlük Gider",-g);}
  state.filo.forEach(t=>{if(t.hedef){const sf=window.SOFOR_HAVUZU[t.soforIdx||0];t.enerji=Math.max(15,(t.enerji??100)-0.08*oyunHizi);const yorgunCarp=(t.enerji<30)?0.72:1.0;
    if(!t.olay&&t.ilerleme>0.25&&t.ilerleme<0.75&&Math.random()<0.035*oyunHizi){const ev=DINAMIK_OLAYLAR[Math.floor(Math.random()*DINAMIK_OLAYLAR.length)];t.olay=ev.ad;t.hizCarp=ev.h;t.olayMasraf=(t.olayMasraf||0)+ev.m;}
    t.ilerleme+=(0.024*t.hiz*sf.hizBonus*(t.hizCarp||1)*yorgunCarp*oyunHizi)*(180/t.toplamKm);t.bakim=Math.max(15,t.bakim-(0.055/sf.hasarKoruma)*oyunHizi);
    if(t.ilerleme>=1){const i1=window.ILLER[t.konum-1][1],i2=window.ILLER[t.hedef-1][1],fin=window.hesaplaSeferFinans(t.toplamKm,t.odul,t,t.agirlik,t.olayMasraf);state.kasa+=fin.netKar;t.konum=t.hedef;t.hedef=null;t.ilerleme=0;t.sonKar=fin.netKar;t.olay="";t.hizCarp=1;state.itibar=Math.min(100,state.itibar+(fin.netKar>0?1:-2));state.sicil.toplamSefer++;state.sicil.toplamKm+=t.toplamKm;if(fin.netKar>state.sicil.enYuksekKar){state.sicil.enYuksekKar=fin.netKar;state.sicil.enKarliHat=`${i1} ➔ ${i2} (+${fin.netKar.toLocaleString()}₺)`;}kayitEkle(`🚚 ${i1}➔${i2} Net Kâr`,fin.netKar);kontratUret();toast(`✅ ${i1}➔${i2} Tamam! Net: +${fin.netKar.toLocaleString()}₺`);}}});kaydet();cizUI();},500);
cizUI();

