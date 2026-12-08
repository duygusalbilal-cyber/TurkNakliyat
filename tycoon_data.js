window.ILLER=[
[1,"Adana",35.32,37.00,"Tekstil"],[2,"Adıyaman",38.28,37.76,"Tütün"],[3,"Afyon",30.54,38.76,"Mermer"],[4,"Ağrı",43.05,39.72,"Hayvan"],[5,"Amasya",35.83,40.65,"Elma"],
[6,"Ankara",32.85,39.93,"Savunma"],[7,"Antalya",30.71,36.89,"Yaş Sebze"],[8,"Artvin",41.82,41.18,"Çay"],[9,"Aydın",27.84,37.85,"İncir"],[10,"Balıkesir",27.88,39.65,"Zeytin"],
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
window.TIR_MODELLER=[
  {id:"bmc",ad:"BMC Tuğra 1846",fiyat:85000,hiz:1.0,yakit:1.2,renk:"#dc2626"},
  {id:"ford",ad:"Ford F-Max 500",fiyat:125000,hiz:1.25,yakit:1.0,renk:"#1d4ed8"},
  {id:"mercedes",ad:"Mercedes Actros 1851",fiyat:185000,hiz:1.45,yakit:0.9,renk:"#e2e8f0"},
  {id:"scania",ad:"Scania S730 V8",fiyat:260000,hiz:1.75,yakit:1.1,renk:"#facc15"}
];
window.mesafeHesapla=function(il1,il2){
  const dx=(il2[2]-il1[2])*85,dy=(il2[3]-il1[3])*111;
  return Math.max(60,Math.round(Math.hypot(dx,dy)*1.22));
};
window.LIMAN_ILLER=[1,7,10,16,17,28,31,33,34,35,41,48,52,53,55,57,59,61,67,74,77];
window.SANAYI_ILLER=[6,11,16,20,26,27,34,35,38,41,42,43,45,54,59,68,71,78,81];
window.SEKTOR_YUKLER={
  liman:[{ad:"İthalat Konteyneri",c:1.38,a:1.15},{ad:"İhracat Kargosu",c:1.34,a:1.10},{ad:"Gümrüklü Elektronik",c:1.42,a:1.05}],
  sanayi:[{ad:"Otomotiv Yedek Parça",c:1.28,a:1.12},{ad:"Ağır Sanayi Makinesi",c:1.36,a:1.28},{ad:"Demir Çelik Bobin",c:1.30,a:1.25}],
  tarim:[{ad:"Soğuk Zincir Gıda (Frigo)",c:1.32,a:1.08},{ad:"Yaş Sebze & Meyve",c:1.24,a:1.02},{ad:"Tahıl & Bakliyat",c:1.16,a:1.15}]
};
window.SOFOR_HAVUZU=[
  {ad:"Ahmet Yılmaz",yetenek:"Eco Sürüş",yakitBonus:0.88,hizBonus:1.00,hasarKoruma:1.0},
  {ad:"Mehmet Kaya",yetenek:"Ekspres Pilot",yakitBonus:1.06,hizBonus:1.18,hasarKoruma:0.95},
  {ad:"Mustafa Demir",yetenek:"Hassas Kargo",yakitBonus:0.96,hizBonus:1.02,hasarKoruma:1.25},
  {ad:"Hasan Çelik",yetenek:"Uzun Yol Ustası",yakitBonus:0.92,hizBonus:1.10,hasarKoruma:1.10},
  {ad:"Ali Şahin",yetenek:"Gece Kuşu",yakitBonus:0.95,hizBonus:1.14,hasarKoruma:1.05},
  {ad:"Emre Aydın",yetenek:"Ağır Nakliyat",yakitBonus:0.90,hizBonus:1.05,hasarKoruma:1.20}
];
window.DORSE_TIPLERI=[
  {id:"frigo",ad:"Frigo (Soğuk Hava)",carpan:1.20},
  {id:"konteyner",ad:"40ft Konteyner",carpan:1.28},
  {id:"tanker",ad:"Akaryakıt Tankeri",carpan:1.32},
  {id:"tenteli",ad:"Standart Tenteli",carpan:1.05}
];
