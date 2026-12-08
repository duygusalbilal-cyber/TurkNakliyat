window.insaaGercekciTir=function(tir,kupaMat,dorseGroup,dorseTex){
  while(tir.children.length)tir.remove(tir.children[0]);
  const koyuMetal=new THREE.MeshStandardMaterial({color:0x111827,metalness:0.85,roughness:0.25});
  const kromMat=new THREE.MeshStandardMaterial({color:0xf8fafc,metalness:0.95,roughness:0.08});
  const camMat=new THREE.MeshStandardMaterial({color:0x050a14,metalness:0.95,roughness:0.05});

  // 1. Sasi & Celik Tampon & Cekici Mafsali
  const sasi=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.35,8.2),koyuMetal);sasi.position.set(0,0.78,2.2);tir.add(sasi);
  const tampon=new THREE.Mesh(new THREE.BoxGeometry(2.78,0.52,0.55),koyuMetal);tampon.position.set(0,0.62,6.05);tir.add(tampon);
  const panjur=new THREE.Mesh(new THREE.BoxGeometry(2.15,1.25,0.15),koyuMetal);panjur.position.set(0,1.45,6.02);tir.add(panjur);
  for(let i=0;i<5;i++){const cita=new THREE.Mesh(new THREE.BoxGeometry(1.95,0.06,0.18),kromMat);cita.position.set(0,1.05+i*0.2,6.04);tir.add(cita);}

  // 2. Kavisli Aerodinamik Kabin Profili (ExtrudeGeometry - Kutu Degil)
  const sh=new THREE.Shape();
  sh.moveTo(0,0);sh.lineTo(3.1,0);sh.lineTo(3.1,1.35);sh.quadraticCurveTo(3.05,2.2,2.55,2.95);
  sh.quadraticCurveTo(2.1,3.35,0.4,3.35);sh.lineTo(0,3.1);sh.closePath();
  const kabinGeo=new THREE.ExtrudeGeometry(sh,{depth:2.56,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:0.12,bevelThickness:0.12});
  kabinGeo.center();
  const kabin=new THREE.Mesh(kabinGeo,kupaMat);
  kabin.rotation.y=-Math.PI/2;kabin.position.set(0,2.35,4.45);kabin.castShadow=true;tir.add(kabin);

  // Egimli On Cam, Guneslik, Aynalar, Egzoz & Yakıt Depolari
  const onCam=new THREE.Mesh(new THREE.BoxGeometry(2.42,1.15,0.08),camMat);onCam.position.set(0,2.78,5.76);onCam.rotation.x=-0.24;tir.add(onCam);
  const guneslik=new THREE.Mesh(new THREE.BoxGeometry(2.65,0.24,0.35),koyuMetal);guneslik.position.set(0,3.45,5.68);guneslik.rotation.x=0.2;tir.add(guneslik);
  [-1.52,1.52].forEach(x=>{
    const ayna=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.85,0.28),koyuMetal);ayna.position.set(x,2.65,5.35);tir.add(ayna);
    const egzoz=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.11,3.8,16),kromMat);egzoz.position.set(x*0.92,2.55,2.75);tir.add(egzoz);
    const depo=new THREE.Mesh(new THREE.CylinderGeometry(0.38,0.38,1.9,20),kromMat);depo.rotation.x=Math.PI/2;depo.position.set(x*0.78,0.88,1.8);tir.add(depo);
    const korna=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.12,0.65,12),kromMat);korna.rotation.x=Math.PI/2;korna.position.set(x*0.55,4.08,4.6);tir.add(korna);
  });

  // LED Far Mercekleri
  [-1.02,1.02].forEach(fx=>{const far=new THREE.Mesh(new THREE.BoxGeometry(0.48,0.22,0.1),new THREE.MeshBasicMaterial({color:0xfef9c3}));far.position.set(fx,0.72,6.32);tir.add(far);});

  // 3. Kavisli Camurluk Davlumbazlari & Krom Jantli 12 Lastik
  const tekerler=[];
  [4.95,2.75,-0.85,-2.65,-4.65,-6.35].forEach((z,idx)=>{
    [-1.36,1.36].forEach(x=>{
      const tg=new THREE.Group();
      const lastik=new THREE.Mesh(new THREE.TorusGeometry(0.46,0.18,14,28),new THREE.MeshStandardMaterial({color:0x090d16,roughness:0.85}));
      lastik.rotation.y=Math.PI/2;tg.add(lastik);
      const jant=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.34,18),kromMat);
      jant.rotation.z=Math.PI/2;tg.add(jant);
      tg.position.set(x,0.64,z);tir.add(tg);tekerler.push(tg);
      if(idx>0){const camurluk=new THREE.Mesh(new THREE.CylinderGeometry(0.74,0.74,0.52,16,1,true,0,Math.PI),koyuMetal);camurluk.rotation.z=Math.PI/2;camurluk.rotation.y=Math.PI/2;camurluk.position.set(x,0.64,z);tir.add(camurluk);}
    });
  });

  // 4. Detayli Dorse & Arka Kapi/Tampon/Sogutucu Unitesi
  tir.add(dorseGroup);
  window.dorseDegis=function(t){
    while(dorseGroup.children.length)dorseGroup.remove(dorseGroup.children[0]);
    if(t==="tanker"){
      const sil=new THREE.Mesh(new THREE.CylinderGeometry(1.46,1.46,9.5,32),kromMat);sil.rotation.x=Math.PI/2;sil.position.set(0,2.35,-2.5);sil.castShadow=true;dorseGroup.add(sil);
    }else{
      const gov=new THREE.Mesh(new THREE.BoxGeometry(2.82,3.55,9.5),new THREE.MeshStandardMaterial({map:t==="frigo"?dorseTex:null,color:t==="konteyner"?0x1d4ed8:0xf8fafc,roughness:0.3,metalness:0.15}));
      gov.position.set(0,2.42,-2.5);gov.castShadow=true;dorseGroup.add(gov);
      const sog=new THREE.Mesh(new THREE.BoxGeometry(1.85,1.05,0.65),kromMat);sog.position.set(0,3.65,2.45);dorseGroup.add(sog);
    }
    const cerceve=new THREE.Mesh(new THREE.BoxGeometry(2.86,3.6,0.14),koyuMetal);cerceve.position.set(0,2.42,-7.26);dorseGroup.add(cerceve);
    [-0.55,0.55].forEach(kx=>{const kol=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,3.3),kromMat);kol.position.set(kx,2.42,-7.35);dorseGroup.add(kol);});
    [-1.38,1.38].forEach(sx=>{const kor=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.34,5.4),kromMat);kor.position.set(sx,0.75,-3.2);dorseGroup.add(kor);const pac=new THREE.Mesh(new THREE.BoxGeometry(0.65,0.52,0.06),koyuMetal);pac.position.set(sx*0.78,0.46,-7.3);dorseGroup.add(pac);});
    const aTampon=new THREE.Mesh(new THREE.BoxGeometry(2.76,0.28,0.22),koyuMetal);aTampon.position.set(0,0.64,-7.32);dorseGroup.add(aTampon);
  };
  window.dorseDegis("frigo");
  return {tekerler,onCam};
};
