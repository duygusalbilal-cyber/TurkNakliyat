window.MEGA_OZELLIKLER=[
  {id:"arGe_yakit",ad:"🔬 Hibrit Motor Ar-Ge",fiyat:48000,kat:"Ar-Ge",aciklama:"Tüm filoda yakıt tüketimini %15 azaltır."},
  {id:"arGe_gps",ad:"🛰️ Uydu Filo Takip AI",fiyat:52000,kat:"Ar-Ge",aciklama:"Rota optimizasyonu ile sefer hızını +%18 artırır."},
  {id:"sigorta_kasko",ad:"🛡️ Kurumsal Filo Kaskosu",fiyat:35000,kat:"Finans",aciklama:"Yol olayları ve bakım masraflarını %40 düşürür."},
  {id:"hgs_kurumsal",ad:"🛣️ Kurumsal HGS/OGS Paketi",fiyat:28000,kat:"Operasyon",aciklama:"Otoyol ve köprü geçiş ücretlerini sıfırlar."},
  {id:"pazarlama_tv",ad:"📺 Ulusal TV Reklamı",fiyat:60000,kat:"Pazarlama",aciklama:"Şirket itibarını +15 artırır, navlun fiyatlarına +%20 ekler."},
  {id:"sadakat_vip",ad:"🤝 Kurumsal Müşteri Kulübü",fiyat:72000,kat:"Pazarlama",aciklama:"Büyük holdinglerden sabit yüksek kârlı yükler çeker (+%25 gelir)."},
  {id:"vergi_tesvik",ad:"📜 Lojistik İhracat Teşviki",fiyat:85000,kat:"Finans",aciklama:"Her gün devlet teşviki olarak kasaya +12.500 ₺ aktarır."},
  {id:"yakit_vadeli",ad:"🛢️ Toptan Akaryakıt Anlaşması",fiyat:68000,kat:"Operasyon",aciklama:"Mazot maliyetini kalıcı olarak %22 düşürür."},
  {id:"egitim_akademi",ad:"🎓 Şoför Sürüş Akademisi",fiyat:45000,kat:"İK",aciklama:"Şoförlerin kaza ve yıpranma oranını %50 azaltır."},
  {id:"gumruk_tir",ad:"🌍 TIR Karnesi & Uluslararası Yetki",fiyat:110000,kat:"Operasyon",aciklama:"Avrupa & Ortadoğu sınır hatlarını açar (+%35 navlun)."}
];
window.HABERLER=[
  "📰 Borsa İstanbul'da lojistik ve taşımacılık endeksi %4.2 yükseldi!",
  "⛽ Akaryakıt fiyatlarında kurumsal filo indirimi açıklandı.",
  "🚛 Türkiye ihracat hacmi rekor kırdı; konteyner talebi zirvede!",
  "🛣️ Kuzey Marmara ve Anadolu otoyollarında yeni lojistik koridoru açıldı.",
  "🏆 Türk Nakliyat sektörde 'Yılın En Hızlı Büyüyen Lojistik Markası' adayı!"
];
window.hisseAl=function(lot){
  if(!state.halkaArz){toast("⚠️ Önce şirketinizi Halka Arz edin!");return;}
  const tutar=Math.round(lot*(state.hisseFiyat||42.5));
  if(state.kasa>=tutar){state.kasa-=tutar;state.hisseLot=(state.hisseLot||0)+lot;kayitEkle(`📈 ${lot} Lot Hisse Alındı`,-tutar);toast(`📈 ${lot} Lot şirket hissesi geri alındı!`);cizUI();}
  else toast("❌ Yetersiz Bakiye!");
};
window.hisseSat=function(lot){
  if(!state.halkaArz||(state.hisseLot||0)<lot){toast("⚠️ Satılacak yeterli lot yok!");return;}
  const tutar=Math.round(lot*(state.hisseFiyat||42.5));
  state.kasa+=tutar;state.hisseLot-=lot;kayitEkle(`💰 ${lot} Lot Hisse Satıldı`,tutar);toast(`💰 ${lot} Lot hisse satıldı (+${tutar.toLocaleString()} ₺)!`);cizUI();
};
window.megaOzellikAl=function(oid){
  state.mega=state.mega||{};const oz=window.MEGA_OZELLIKLER.find(x=>x.id===oid);
  if(oz&&!state.mega[oid]&&state.kasa>=oz.fiyat){
    state.kasa-=oz.fiyat;state.mega[oid]=true;
    if(oid==="pazarlama_tv")state.itibar=Math.min(100,state.itibar+15);
    kayitEkle("⭐ "+oz.ad,-oz.fiyat);toast("⭐ "+oz.ad+" Aktif Edildi!");cizUI();
  }else toast("❌ Yetersiz Bakiye veya Zaten Aktif!");
};
