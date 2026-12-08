window.insaaGercekciKokpit=function(kokpitGroup){
  while(kokpitGroup.children.length)kokpitGroup.remove(kokpitGroup.children[0]);
  const deriMat=new THREE.MeshStandardMaterial({color:0x0f172a,roughness:0.65,metalness:0.15});
  const konsolMat=new THREE.MeshStandardMaterial({color:0x1e293b,roughness:0.45,metalness:0.3});
  const kromMat=new THREE.MeshStandardMaterial({color:0xe2e8f0,metalness:0.9,roughness:0.12});

  // 1. Kavisli Ana Torpido & Orta Konsol
  const anaTorpido=new THREE.Mesh(new THREE.BoxGeometry(2.58,0.58,0.88),deriMat);
  anaTorpido.position.set(0,2.16,5.28);kokpitGroup.add(anaTorpido);
  const ustSiperlik=new THREE.Mesh(new THREE.BoxGeometry(0.82,0.24,0.45),konsolMat);
  ustSiperlik.position.set(0.55,2.52,5.15);kokpitGroup.add(ustSiperlik);

  // 2. Canli Dijital Hiz/Devir Ekrani & Orta GPS Ekrani
  const kCan=document.createElement("canvas");kCan.width=256;kCan.height=128;
  const kCtx=kCan.getContext("2d"),kTex=new THREE.CanvasTexture(kCan);
  const kadran=new THREE.Mesh(new THREE.PlaneGeometry(0.68,0.26),new THREE.MeshBasicMaterial({map:kTex}));
  kadran.position.set(0.55,2.52,4.91);kadran.rotation.y=Math.PI;kadran.rotation.x=-0.18;kokpitGroup.add(kadran);

  const gCan=document.createElement("canvas");gCan.width=256;gCan.height=160;
  const gCtx=gCan.getContext("2d"),gTex=new THREE.CanvasTexture(gCan);
  const gpsEkran=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.26),new THREE.MeshBasicMaterial({map:gTex}));
  gpsEkran.position.set(0.02,2.54,5.02);gpsEkran.rotation.y=Math.PI-0.32;gpsEkran.rotation.x=-0.15;kokpitGroup.add(gpsEkran);

  // 3. 3 Kollu Krom Logolu Donen Direksiyon Simidi
  const dirGrup=new THREE.Group();
  const simit=new THREE.Mesh(new THREE.TorusGeometry(0.25,0.021,16,36),deriMat);dirGrup.add(simit);
  const yatayKol=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.042,0.02),kromMat);dirGrup.add(yatayKol);
  const altKol=new THREE.Mesh(new THREE.BoxGeometry(0.045,0.23,0.02),kromMat);altKol.position.y=-0.11;dirGrup.add(altKol);
  const gobek=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.035,20),konsolMat);gobek.rotation.x=Math.PI/2;dirGrup.add(gobek);
  dirGrup.position.set(0.55,2.42,4.82);dirGrup.rotation.x=-0.42;kokpitGroup.add(dirGrup);

  // 4. On Cam A-Sutunlari, Tavan Konsolu (Telsiz/Takograf) ve Yan Aynalar
  [-1.24,1.24].forEach(x=>{
    const direk=new THREE.Mesh(new THREE.BoxGeometry(0.09,1.35,0.14),deriMat);
    direk.position.set(x,2.95,5.32);direk.rotation.x=-0.22;kokpitGroup.add(direk);
    const aynaKasa=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.62,0.12),konsolMat);
    aynaKasa.position.set(x*1.16,2.75,5.12);aynaKasa.rotation.y=x>0?-0.35:0.35;kokpitGroup.add(aynaKasa);
    const aynaCam=new THREE.Mesh(new THREE.PlaneGeometry(0.18,0.56),new THREE.MeshStandardMaterial({color:0x7dd3fc,metalness:0.95,roughness:0.05}));
    aynaCam.position.set(x*1.16,2.75,5.05);aynaCam.rotation.y=Math.PI+(x>0?-0.35:0.35);kokpitGroup.add(aynaCam);
  });
  const tavan=new THREE.Mesh(new THREE.BoxGeometry(2.55,0.22,0.55),deriMat);tavan.position.set(0,3.52,5.15);kokpitGroup.add(tavan);
  const telsiz=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.12,0.25),new THREE.MeshBasicMaterial({color:0x10b981}));telsiz.position.set(0,3.44,4.98);kokpitGroup.add(telsiz);

  // 5. Calisan On Cam Silecekleri
  const sil1=new THREE.Mesh(new THREE.BoxGeometry(0.022,0.58,0.022),new THREE.MeshBasicMaterial({color:0x020617}));sil1.position.set(0.32,2.55,5.58);kokpitGroup.add(sil1);
  const sil2=sil1.clone();sil2.position.x=-0.42;kokpitGroup.add(sil2);

  window.guncelleKokpitGorsel=function(kmh,vites,mazot,direksiyon,silecekAktif,hedef){
    dirGrup.rotation.z=direksiyon*1.4;
    if(silecekAktif){const a=Math.sin(Date.now()*0.008)*0.65;sil1.rotation.z=a;sil2.rotation.z=a;}
    kCtx.fillStyle="#050b14";kCtx.fillRect(0,0,256,128);
    kCtx.strokeStyle="#0ea5e9";kCtx.lineWidth=4;kCtx.strokeRect(4,4,248,120);
    kCtx.fillStyle="#38bdf8";kCtx.font="bold 44px monospace";kCtx.textAlign="center";kCtx.fillText(kmh+" KM/S",128,58);
    kCtx.fillStyle="#10b981";kCtx.font="bold 22px monospace";kCtx.fillText("VİTES: "+vites+"  |  MAZOT: %"+Math.round(mazot),128,102);
    kTex.needsUpdate=true;

    gCtx.fillStyle="#061526";gCtx.fillRect(0,0,256,160);
    gCtx.strokeStyle="#10b981";gCtx.lineWidth=4;gCtx.beginPath();gCtx.moveTo(25,120);gCtx.quadraticCurveTo(128,40,230,90);gCtx.stroke();
    gCtx.fillStyle="#facc15";gCtx.font="bold 20px sans-serif";gCtx.textAlign="center";gCtx.fillText("HEDEF: "+(hedef||"SERBEST"),128,32);
    gTex.needsUpdate=true;
  };
};
