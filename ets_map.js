window.iller81Koord=[
[1,"Adana",35.32,37.00,"Tekstil"],[2,"Adıyaman",38.28,37.76,"Tütün"],[3,"Afyon",30.54,38.76,"Mermer"],[4,"Ağrı",43.05,39.72,"Hayvan"],[5,"Amasya",35.83,40.65,"Elma"],
[6,"Ankara",32.85,39.93,"Savunma"],[7,"Antalya",30.71,36.89,"Sebze"],[8,"Artvin",41.82,41.18,"Çay"],[9,"Aydın",27.84,37.85,"İncir"],[10,"Balıkesir",27.88,39.65,"Zeytin"],
[11,"Bilecik",29.98,40.14,"Seramik"],[12,"Bingöl",40.50,38.88,"Bal"],[13,"Bitlis",42.11,38.40,"Ceviz"],[14,"Bolu",31.61,40.73,"Kereste"],[15,"Burdur",30.29,37.72,"Mermer"],
[16,"Bursa",29.06,40.18,"Otomotiv"],[17,"Çanakkale",26.41,40.15,"Konserve"],[18,"Çankırı",33.61,40.60,"Tuz"],[19,"Çorum",34.95,40.55,"Makine"],[20,"Denizli",29.09,37.77,"Tekstil"],
[21,"Diyarbakır",40.23,37.91,"Karpuz"],[22,"Edirne",26.56,41.68,"Ayçiçek"],[23,"Elazığ",39.22,38.68,"Krom"],[24,"Erzincan",39.49,39.75,"Maden"],[25,"Erzurum",41.27,39.90,"Et"],
[26,"Eskişehir",30.52,39.78,"Havacılık"],[27,"Gaziantep",37.38,37.06,"Baklava"],[28,"Giresun",38.39,40.91,"Fındık"],[29,"Gümüşhane",39.48,40.46,"Pestil"],[30,"Hakkari",43.74,37.58,"Sınır"],
[31,"Hatay",36.16,36.20,"Çelik"],[32,"Isparta",30.55,37.76,"Gül"],[33,"Mersin",34.64,36.80,"Liman"],[34,"İstanbul",28.98,41.01,"Elektronik"],[35,"İzmir",27.14,38.42,"İhracat"],
[36,"Kars",43.10,40.60,"Kaşar"],[37,"Kastamonu",33.78,41.38,"Kereste"],[38,"Kayseri",35.48,38.73,"Mobilya"],[39,"Kırklareli",27.22,41.73,"Cam"],[40,"Kırşehir",34.16,39.15,"Lastik"],
[41,"Kocaeli",29.94,40.76,"Sanayi"],[42,"Konya",32.48,37.87,"Tahıl"],[43,"Kütahya",29.98,39.42,"Porselen"],[44,"Malatya",38.31,38.35,"Kayısı"],[45,"Manisa",27.43,38.61,"Üzüm"],
[46,"K.Maraş",36.93,37.58,"Dondurma"],[47,"Mardin",40.73,37.31,"Çimento"],[48,"Muğla",28.36,37.21,"Mermer"],[49,"Muş",41.49,38.74,"Şeker"],[50,"Nevşehir",34.71,38.62,"Patates"],
[51,"Niğde",34.68,37.97,"Elma"],[52,"Ordu",37.88,40.98,"Fındık"],[53,"Rize",40.52,41.02,"Çay"],[54,"Sakarya",30.40,40.77,"Vagon"],[55,"Samsun",36.33,41.29,"Liman"],
[56,"Siirt",41.94,37.93,"Fıstık"],[57,"Sinop",35.15,42.02,"Balık"],[58,"Sivas",37.01,39.75,"Demir"],[59,"Tekirdağ",27.51,40.98,"Sanayi"],[60,"Tokat",36.55,40.31,"Sebze"],
[61,"Trabzon",39.72,41.00,"Fındık"],[62,"Tunceli",39.55,39.11,"Bal"],[63,"Şanlıurfa",38.79,37.16,"Pamuk"],[64,"Uşak",29.40,38.68,"Deri"],[65,"Van",43.38,38.49,"Sınır"],
[66,"Yozgat",34.80,39.82,"Tahıl"],[67,"Zonguldak",31.79,41.45,"Kömür"],[68,"Aksaray",34.03,38.37,"Parça"],[69,"Bayburt",40.22,40.25,"Taş"],[70,"Karaman",33.22,37.18,"Bisküvi"],
[71,"Kırıkkale",33.51,39.85,"Yakıt"],[72,"Batman",41.13,37.88,"Petrol"],[73,"Şırnak",42.45,37.52,"Habur"],[74,"Bartın",32.34,41.63,"Çimento"],[75,"Ardahan",42.70,41.11,"Hayvan"],
[76,"Iğdır",44.04,39.92,"İhracat"],[77,"Yalova",29.27,40.65,"Tersane"],[78,"Karabük",32.62,41.20,"Çelik"],[79,"Kilis",37.11,36.72,"Zeytin"],[80,"Osmaniye",36.25,37.07,"Fıstık"],[81,"Düzce",31.16,40.84,"Otomotiv"]
];
window.aktifIl=window.iller81Koord[33];window.hedefIl=null;
window.lonX=(lon,w)=>24+((lon-25.8)/(44.8-25.8))*(w-48);
window.latY=(lat,h)=>(h-20)-((lat-35.8)/(42.3-35.8))*(h-40);
window.haritaKur=function(onSec){
  const m=document.createElement("div");m.id="trModal";m.className="p";
  m.style.cssText="display:none;top:50%;left:50%;transform:translate(-50%,-50%);width:740px;height:430px;z-index:40;border:2px solid #38bdf8";
  m.innerHTML='<div style="display:flex;justify-content:space-between;margin-bottom:5px"><b style="color:#38bdf8">🗺️ TÜRKİYE 81 İL HARİTASI (Şehre Tıkla)</b><button class="o" style="width:85px;margin:0" onclick="window.haritaAc()">KAPAT (M)</button></div><canvas id="trCan" width="714" height="350" style="background:#06101f;border-radius:8px;cursor:pointer"></canvas><div style="font-size:11px;color:#4ade80;margin-top:4px">Sarı: Konumun | Yeşil: Hedef | Mavi: 81 İl</div>';
  document.body.appendChild(m);
  document.getElementById("trCan").onclick=function(e){
    const r=this.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
    let sec=null,md=18;window.iller81Koord.forEach(il=>{let d=Math.hypot(window.lonX(il[2],714)-mx,window.latY(il[3],350)-my);if(d<md){md=d;sec=il;}});
    if(sec&&sec[0]!==window.aktifIl[0]){window.hedefIl=sec;onSec(sec);m.style.display="none";}
  };
};
window.haritaAc=function(){
  const m=document.getElementById("trModal");if(!m)return;
  m.style.display=m.style.display==="none"?"block":"none";
  if(m.style.display==="block"){
    const c=document.getElementById("trCan").getContext("2d");c.clearRect(0,0,714,350);
    c.fillStyle="#0c243c";c.beginPath();c.roundRect(16,14,682,322,20);c.fill();c.strokeStyle="#0284c7";c.stroke();
    if(window.hedefIl){c.strokeStyle="#10b981";c.lineWidth=3;c.setLineDash([6,4]);c.beginPath();c.moveTo(window.lonX(window.aktifIl[2],714),window.latY(window.aktifIl[3],350));c.lineTo(window.lonX(window.hedefIl[2],714),window.latY(window.hedefIl[3],350));c.stroke();c.setLineDash([]);}
    window.iller81Koord.forEach(il=>{let x=window.lonX(il[2],714),y=window.latY(il[3],350),a=il[0]===window.aktifIl[0],hf=window.hedefIl&&il[0]===window.hedefIl[0];c.fillStyle=a?"#facc15":(hf?"#10b981":"#38bdf8");c.beginPath();c.arc(x,y,a||hf?6:3.5,0,Math.PI*2);c.fill();c.fillStyle="#e2e8f0";c.font="9px sans-serif";c.fillText(il[1],x+5,y+3);});
  }
};
window.miniHaritaCiz=function(ctx,oran){
  ctx.clearRect(0,0,238,88);ctx.fillStyle="#08182b";ctx.fillRect(2,2,234,84);
  window.iller81Koord.forEach(il=>{ctx.fillStyle="#1e3a5f";ctx.fillRect(window.lonX(il[2],238),window.latY(il[3],88),2,2);});
  const ax=window.lonX(window.aktifIl[2],238),ay=window.latY(window.aktifIl[3],88);
  if(window.hedefIl){const hx=window.lonX(window.hedefIl[2],238),hy=window.latY(window.hedefIl[3],88);ctx.strokeStyle="#10b981";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(hx,hy);ctx.stroke();ctx.fillStyle="#facc15";ctx.beginPath();ctx.arc(ax+(hx-ax)*oran,ay+(hy-ay)*oran,4,0,Math.PI*2);ctx.fill();}
  else{ctx.fillStyle="#facc15";ctx.beginPath();ctx.arc(ax,ay,4,0,Math.PI*2);ctx.fill();}
};
