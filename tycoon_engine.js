const DEPARTMANLAR=[
  {id:"cagri",ad:"📞 Çağrı Merkezi Odası",fiyat:55000,bonus:1.15,aciklama:"Müşteri ağını büyütür, tüm sefer gelirlerini +%15 artırır."},
  {id:"gumruk",ad:"🛃 Gümrük Müşavirliği Odası",fiyat:75000,bonus:1.22,aciklama:"İthalat/İhracat izinleri açar, sefer gelirlerini +%22 artırır."},
  {id:"vip",ad:"🏆 VIP Toplantı Salonu",fiyat:95000,bonus:1.30,aciklama:"Holding prestiji sağlar, tüm navlun kazançlarını +%30 artırır."}
];
window.odaInsaEt=function(oid){
  state.odalar=state.odalar||{};const dp=DEPARTMANLAR.find(x=>x.id===oid);
  if(dp&&!state.odalar[oid]&&state.kasa>=dp.fiyat){state.kasa-=dp.fiyat;state.odalar[oid]=true;state.itibar=Math.min(100,state.itibar+5);kayitEkle("🏗️ "+dp.ad,-dp.fiyat);toast("🏗️ "+dp.ad+" İnşa Edildi!");cizUI();}
  else toast("❌ Yetersiz Bakiye veya Zaten Kurulu!");
};
window.otoSevkiyatToggle=function(){
  if(!state.personel.some(p=>p.gorev.includes("Sevkiyat"))){toast("⚠️ Otomatik sevkiyat için önce Ofis & İK'dan Sevkiyat Şefi işe alın!");return;}
  state.otoSevk=!state.otoSevk;toast(state.otoSevk?"🤖 Otomatik Sevkiyat Modu AÇILDI!":"⏸️ Otomatik Sevkiyat Durduruldu.");cizUI();
};
const YUK_TIPLERI=[{ad:"Elektronik",c:1.25,a:1.05},{ad:"Otomotiv",c:1.2,a:1.15},{ad:"Gıda / Frigo",c:1.3,a:1.1},{ad:"Ağır Yük",c:1.35,a:1.3},{ad:"Tekstil",c:1.1,a:0.95}];
const ADAY_HAVUZU=[
  {ad:"Selin Demir",gorev:"Muhasebeci",maas:2500,ucret:25000,renk:0xfacc15,renkStr:"#facc15",etki:"Mazot giderini %15 düşürür, vergi avantajı sağlar."},
  {ad:"Kemal Arslan",gorev:"Sevkiyat Şefi",maas:3000,ucret:32000,renk:0x10b981,renkStr:"#10b981",etki:"Navlun gelirlerini +%18 artırır, seferleri hızlandırır."},
  {ad:"Burak Koç",gorev:"Uzun Yol Şoförü",maas:2200,ucret:18000,renk:0x38bdf8,renkStr:"#38bdf8",etki:"Yeni çekiciler için profesyonel şoför kadrosu."},
  {ad:"Zeynep Kaya",gorev:"Kıdemli Mali Müşavir",maas:3500,ucret:45000,renk:0xe879f9,renkStr:"#e879f9",etki:"Tüm operasyon masraflarını %20 azaltır."}
];

let state=JSON.parse(localStorage.getItem("tn_ofis_v1"))||{
  kasa:160000,gun:1,saat:8,itibar:55,kredi:0,subeler:[34],defter:[],
  personel:[{ad:"Bilal (Kurucu)",gorev:"Genel Müdür",maas:0,renk:0x10b981,renkStr:"#10b981"},{ad:"Ahmet Yılmaz",gorev:"Baş Şoför",maas:2000,renk:0x38bdf8,renkStr:"#38bdf8"}],
  filo:[{id:1,ad:"BMC Tuğra #1",sofor:"Ahmet Yılmaz",model:"bmc",renk:"#dc2626",dorse:"frigo",hiz:1,yakit:1.1,konum:34,hedef:null,ilerleme:0,odul:0,yuk:"",agirlik:1,toplamKm:0,bakim:100,sonKar:0}],
  kontratlar:[]
};
let oyunHizi=1,solAktif="filo",sagAktif="borsa";
function kaydet(){localStorage.setItem("tn_ofis_v1",JSON.stringify(state));}
function toast(m){const t=document.getElementById("toast");t.innerText=m;t.style.display="block";clearTimeout(t.tm);t.tm=setTimeout(()=>t.style.display="none",3800);}
function kayitEkle(metin,tutar){state.defter.unshift({gun:state.gun,metin,tutar});if(state.defter.length>15)state.defter.pop();}

window.hesaplaSeferFinans=function(km,odul,t,agirlik){
  const muhasebeVar=state.personel.some(p=>p.gorev.includes("Muhasebe")||p.gorev.includes("Mali"));
  const sefVar=state.personel.some(p=>p.gorev.includes("Sevkiyat"));
  const dorseCarp=t.dorse==="tanker"?1.3:(t.dorse==="konteyner"?1.25:(t.dorse==="frigo"?1.18:1.05));
  const od=state.odalar||{};const odaCarp=(od.cagri?1.15:1)*(od.gumruk?1.22:1)*(od.vip?1.30:1);const brut=Math.round(odul*dorseCarp*(sefVar?1.18:1.0)*odaCarp);
  const yakit=Math.round(km*10.0*t.yakit*(agirlik||1)*(muhasebeVar?0.82:1.0));
  const bakim=Math.round(km*2.2*(muhasebeVar?0.85:1.0));
  const toplamMasraf=yakit+bakim;
  return {brut,yakit,bakim,toplamMasraf,netKar:brut-toplamMasraf};
};

function kontratUret(){
  state.kontratlar=[];
  for(let i=0;i<7;i++){
    const b=state.subeler[i%state.subeler.length];let h=Math.ceil(Math.random()*81);if(h===b)h=(b%81)+1;
    const i1=window.ILLER[b-1],i2=window.ILLER[h-1],km=window.mesafeHesapla(i1,i2),yt=YUK_TIPLERI[Math.floor(Math.random()*YUK_TIPLERI.length)];
    const odul=Math.round(km*(48+state.itibar*0.35)*yt.c);
    state.kontratlar.push({id:Date.now()+i,bas:b,hed:h,km,odul,yuk:yt.ad,agirlik:yt.a});
  }
}
if(!state.kontratlar.length)kontratUret();
window.kurTycoon3D();

window.hizDegis=function(){oyunHizi=oyunHizi===1?2:(oyunHizi===2?4:1);document.getElementById("hizMod").innerText=oyunHizi+"x";};
window.sifirla=function(){if(confirm("Ofis ve şirket sıfırlansın mı?")){localStorage.removeItem("tn_ofis_v1");location.reload();}};
window.solSekme=function(s,el){solAktif=s;document.querySelectorAll("#leftPanel .tab").forEach(x=>x.classList.remove("active"));el.classList.add("active");cizUI();};
window.sagSekme=function(s,el){sagAktif=s;document.querySelectorAll("#rightPanel .tab").forEach(x=>x.classList.remove("active"));el.classList.add("active");cizUI();};
window.personelAl=function(idx){const a=ADAY_HAVUZU[idx];if(state.kasa>=a.ucret){state.kasa-=a.ucret;state.personel.push({...a,ad:a.ad+" #"+state.personel.length});kayitEkle("👔 "+a.gorev+" İşe Alındı",-a.ucret);toast("👔 "+a.ad+" ("+a.gorev+") ofiste işe başladı!");cizUI();}else toast("❌ Yetersiz Bakiye!");};
window.tirAl=function(mid){const m=window.TIR_MODELLER.find(x=>x.id===mid);if(state.kasa>=m.fiyat){state.kasa-=m.fiyat;const sf="Şoför #"+(state.filo.length+1);state.filo.push({id:Date.now(),ad:m.ad+" #"+(state.filo.length+1),sofor:sf,model:m.id,renk:m.renk,dorse:"frigo",hiz:m.hiz,yakit:m.yakit,konum:state.subeler[0],hedef:null,ilerleme:0,odul:0,yuk:"",agirlik:1,toplamKm:0,bakim:100,sonKar:0});kayitEkle("🚛 "+m.ad,-m.fiyat);toast("🚛 "+m.ad+" filoya katıldı!");cizUI();}else toast("❌ Yetersiz Bakiye!");};
window.tamirEt=function(tid){const t=state.filo.find(x=>x.id===tid);if(t&&state.kasa>=3500){state.kasa-=3500;t.bakim=100;kayitEkle("🔧 "+t.ad+" Bakımı",-3500);toast("🔧 Bakım tamamlandı!");cizUI();}};
window.seferBaslat=function(kid){const k=state.kontratlar.find(x=>x.id===kid),bt=state.filo.find(t=>!t.hedef&&t.bakim>15);if(!bt){toast("⚠️ Peronda boş tır yok! (Galeri sekmesinden yeni tır alın)");return;}bt.konum=k.bas;bt.hedef=k.hed;bt.ilerleme=0;bt.odul=k.odul;bt.yuk=k.yuk;bt.agirlik=k.agirlik;bt.toplamKm=k.km;state.kontratlar=state.kontratlar.filter(x=>x.id!==kid);if(state.kontratlar.length<4)kontratUret();toast("🚚 "+bt.ad+" yükünü aldı, ofis bahçesinden yola çıktı!");cizUI();};
window.krediAl=function(){state.kasa+=100000;state.kredi+=115000;kayitEkle("🏦 Ticari Kredi",100000);toast("🏦 100.000 ₺ Kredi Alındı!");cizUI();};
window.krediOde=function(){if(state.kasa>=25000&&state.kredi>0){const od=Math.min(25000,state.kredi);state.kasa-=od;state.kredi-=od;kayitEkle("💳 Kredi Ödemesi",-od);toast("✅ "+od.toLocaleString()+" ₺ Ödendi!");cizUI();}};
function cizUI(){
  document.getElementById("kasa").innerText=Math.round(state.kasa).toLocaleString("tr-TR");document.getElementById("gun").innerText=state.gun;document.getElementById("saat").innerText=String(Math.floor(state.saat)).padStart(2,"0")+":00";document.getElementById("subeSayi").innerText=state.personel.length;document.getElementById("filoSayi").innerText=state.filo.length;document.getElementById("itibar").innerText=state.itibar;
  let sh="";
  if(solAktif==="filo"){const sefVar=state.personel.some(p=>p.gorev.includes("Sevkiyat"));sh+=`<button class="${state.otoSevk?\x27btnG\x27:\x27btnO\x27}" style="margin:0" onclick="window.otoSevkiyatToggle()">🤖 Otomatik Sevkiyat: ${state.otoSevk?\x27AÇIK (Aktif)\x27:\x27KAPALI\x27} ${sefVar?\x27\x27:\x27(Sevkiyat Şefi Gerekli)\x27}</button>`;
      if(state.otoSevk&&state.personel.some(p=>p.gorev.includes("Sevkiyat"))){
    const bos=state.filo.find(t=>!t.hedef&&t.bakim>25);
    if(bos&&state.kontratlar.length>0)window.seferBaslat(state.kontratlar[0].id);
  }
  state.filo.forEach(t=>{const k1=window.ILLER[t.konum-1][1],k2=t.hedef?window.ILLER[t.hedef-1][1]:"Peronda",fin=t.hedef?window.hesaplaSeferFinans(t.toplamKm,t.odul,t,t.agirlik):null;
      sh+=`<div class="card"><h4><span>${t.ad}</span><span style="color:${t.bakim>45?'#4ade80':'#ef4444'}">%${Math.round(t.bakim)} Kondisyon</span></h4>Şoför: <b>${t.sofor}</b> | Konum: <b>${k1}</b><br>${t.hedef?`Rota: <b>${k1} ➔ ${k2}</b> (%${Math.round(t.ilerleme*100)})<br>Net Kazanç: <b style="color:#4ade80">+${fin.netKar.toLocaleString()}₺</b>`:`Durum: <b style="color:#38bdf8">Ofis Peronunda Hazır</b>`}${t.bakim<95?`<button class="btnO" onclick="window.tamirEt(${t.id})">🔧 Bakım Yap (3.500₺)</button>`:""}${window.surusModuAc?`<button class="btnB" onclick="window.surusModuAc(state.filo.find(x=>x.id===${t.id}))">🎮 TIRI KENDİN SÜR (3D)</button>`:""}</div>`;});
  }else if(solAktif==="galeri"){
    window.TIR_MODELLER.forEach(m=>{sh+=`<div class="card"><h4><span>${m.ad}</span><span style="color:#4ade80">${m.fiyat.toLocaleString()}₺</span></h4>Hız: <b>${m.hiz}x</b> | Yakıt: <b>${m.yakit}x</b><button class="btnG" onclick="window.tirAl('${m.id}')">SATIN AL & PERONA ÇEK</button></div>`;});
  }else{
    sh+=`<div class="card"><h4>👔 İnsan Kaynakları & Ofis Kadrosu (${state.personel.length} Kişi)</h4>Ofise muhasebeci, sevkiyat şefi ve şoför alarak şirket kârlılığını katlayın.</div>`;
    DEPARTMANLAR.forEach(dp=>{const kurulu=state.odalar&&state.odalar[dp.id];sh+=`<div class="card"><h4><span>${dp.ad}</span><span style="color:#38bdf8">${dp.fiyat.toLocaleString()}₺</span></h4><span style="font-size:11px;color:#cbd5e1">${dp.aciklama}</span>${kurulu?`<div style="color:#4ade80;font-weight:bold;margin-top:4px">✅ DEPARTMAN AKTİF</div>`:`<button class="btnB" onclick="window.odaInsaEt(\x27${dp.id}\x27)">🏗️ ODAYI İNŞA ET</button>`}</div>`;});ADAY_HAVUZU.forEach((a,i)=>{sh+=`<div class="card"><h4><span>${a.ad} (${a.gorev})</span><span style="color:#facc15">${a.ucret.toLocaleString()}₺</span></h4><span style="font-size:11px;color:#cbd5e1">${a.etki}</span><br><span style="font-size:11px;color:#f87171">Günlük Maaş: -${a.maas.toLocaleString()}₺</span><button class="btnG" onclick="window.personelAl(${i})">İşe Al & Masaya Oturt</button></div>`;});
  }
  document.getElementById("solIcerik").innerHTML=sh;

  let sg="";
  if(sagAktif==="borsa"){
    sg+=`<button class="btnB" style="margin:0" onclick="kontratUret();cizUI()">🔄 Yeni Nakliye İhaleleri Çek</button>`;
    state.kontratlar.forEach(k=>{const i1=window.ILLER[k.bas-1][1],i2=window.ILLER[k.hed-1][1],f=window.hesaplaSeferFinans(k.km,k.odul,state.filo[0],k.agirlik);sg+=`<div class="card"><h4><span>${i1} ➔ ${i2}</span><span style="color:#4ade80">+${f.netKar.toLocaleString()}₺ Net</span></h4>Yük: <b>${k.yuk}</b> | Mesafe: <b>${k.km} km</b><button class="btnG" onclick="window.seferBaslat(${k.id})">🚚 PERONDAKİ TIRA YÜK VER</button></div>`;});
  }else{
    const maasGider=state.personel.reduce((s,p)=>s+(p.maas||0),0);
    sg+=`<div class="card"><h4>Muhasebe & Banka</h4>Günlük Personel Maaşı: <b style="color:#f87171">-${maasGider.toLocaleString()}₺</b><br>Banka Borcu: <b style="color:#facc15">${state.kredi.toLocaleString()}₺</b><button class="btnO" onclick="window.krediAl()">🏦 100.000₺ Ticari Kredi Çek</button>${state.kredi>0?`<button class="btnG" onclick="window.krediOde()">💳 25.000₺ Taksit Öde</button>`:""}</div>`;
    if(state.defter.length)sg+=`<div class="card"><h4>Muhasebe Kasa Defteri</h4>`+state.defter.slice(0,7).map(d=>`<div style="display:flex;justify-content:space-between;border-top:1px solid #1e293b;padding-top:4px;margin-top:4px;font-size:11px"><span>G${d.gun}: ${d.metin}</span><b style="color:${d.tutar>=0?'#4ade80':'#f87171'}">${d.tutar>=0?'+':''}${d.tutar.toLocaleString()}₺</b></div>`).join("")+`</div>`;
  }
  document.getElementById("sagIcerik").innerHTML=sg;
  window.guncelle3DHarita(state.subeler,state.filo,state.personel,state.odalar);
}

setInterval(()=>{state.saat+=0.25*oyunHizi;if(state.saat>=24){state.saat=0;state.gun++;const g=state.personel.reduce((s,p)=>s+(p.maas||0),0);state.kasa-=g;kayitEkle("👔 Günlük Personel Maaşları",-g);toast("📅 Gün "+state.gun+" | Personel Maaşları Ödendi: -"+g.toLocaleString()+"₺");}
  const sefHiz=state.personel.some(p=>p.gorev.includes("Sevkiyat"))?1.2:1.0;
    if(state.otoSevk&&state.personel.some(p=>p.gorev.includes("Sevkiyat"))){
    const bos=state.filo.find(t=>!t.hedef&&t.bakim>25);
    if(bos&&state.kontratlar.length>0)window.seferBaslat(state.kontratlar[0].id);
  }
  state.filo.forEach(t=>{if(t.hedef){t.ilerleme+=(0.025*t.hiz*sefHiz*oyunHizi)*(180/t.toplamKm);t.bakim=Math.max(15,t.bakim-0.05*oyunHizi);if(t.ilerleme>=1){const i1=window.ILLER[t.konum-1][1],i2=window.ILLER[t.hedef-1][1],fin=window.hesaplaSeferFinans(t.toplamKm,t.odul,t,t.agirlik);state.kasa+=fin.netKar;t.konum=t.hedef;t.hedef=null;t.ilerleme=0;state.itibar=Math.min(100,state.itibar+1);kayitEkle(`🚚 ${i1}➔${i2} Net Kâr`,fin.netKar);kontratUret();toast(`✅ ${t.ad} seferi tamamladı! Net Kâr: +${fin.netKar.toLocaleString()}₺`);}}});
  kaydet();cizUI();
},500);
cizUI();


