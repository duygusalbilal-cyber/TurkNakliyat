window.RAKIP_SIRKETLER=[
  {ad:"Anadolu Ekspres Lojistik",sermaye:320000,filo:4,itibar:62,renk:"#f97316"},
  {ad:"Marmara Trans A.Ş.",sermaye:480000,filo:6,itibar:74,renk:"#a855f7"},
  {ad:"Avrasya Kargo Holding",sermaye:650000,filo:8,itibar:85,renk:"#ec4899"}
];
window.TESIS_YUKSELTMELERI=[
  {id:"yakitTanki",ad:"⛽ Şirket Akaryakıt Tankı",fiyat:65000,aciklama:"Tüm seferlerde mazot maliyetini %20 düşürür."},
  {id:"servisGaraj",ad:"🔧 Merkezi Bakım Atölyesi",fiyat:75000,aciklama:"Bakım maliyetlerini %35 düşürür, yıpranmayı azaltır."},
  {id:"sogukDepo",ad:"❄️ Soğuk Zincir Lojistik Üssü",fiyat:90000,aciklama:"Frigo ve gıda kontratlarından +%25 ekstra kazanç sağlar."}
];
window.rakipSimulasyon=function(state){
  if(!state.tesisler)state.tesisler={};
  window.RAKIP_SIRKETLER.forEach(r=>{
    r.sermaye+=Math.round((1200+Math.random()*2800)*(r.filo*0.4));
    if(Math.random()<0.02&&r.sermaye>250000){r.sermaye-=140000;r.filo++;}
  });
};
