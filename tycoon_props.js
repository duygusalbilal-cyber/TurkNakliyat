window.ekleTonlarcaEsya=function(scene,mod){
  const tl=new THREE.TextureLoader();
  const tBeton=tl.load("assets/beton.jpg"),tMetal=tl.load("assets/pasli_metal.jpg"),tAhsap=tl.load("assets/ahsap_diff.jpg"),tMermer=tl.load("assets/mermer_diff.jpg");
  const mKonteyner1=new THREE.MeshStandardMaterial({map:tMetal,color:0x1d4ed8,metalness:0.65,roughness:0.35});
  const mKonteyner2=new THREE.MeshStandardMaterial({map:tMetal,color:0xb91c1c,metalness:0.65,roughness:0.35});
  const mSandik=new THREE.MeshStandardMaterial({map:tAhsap,roughness:0.8});
  const mBeton=new THREE.MeshStandardMaterial({map:tBeton,roughness:0.9});
  const mMermer=new THREE.MeshStandardMaterial({map:tMermer,roughness:0.3});
  const mAltin=new THREE.MeshStandardMaterial({color:0xfacc15,metalness:0.9,roughness:0.15});

  if(mod==="harita"){
    // 1. Liman Vincleri ve Konteyner Sahalari (Istanbul, Izmir, Mersin, Samsun, Trabzon)
    [34,35,33,55,61].forEach(id=>{
      const il=window.ILLER[id-1],x=window.lonTo3D(il[2])+1.5,z=window.latTo3D(il[3])-0.6;
      const vinc=new THREE.Mesh(new THREE.BoxGeometry(0.28,3.2,0.28),mAltin);vinc.position.set(x,1.9,z);scene.add(vinc);
      const kol=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.2,0.24),mKonteyner2);kol.position.set(x+0.8,3.4,z);scene.add(kol);
      for(let k=0;k<3;k++){const kt=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.5,1.2),k%2===0?mKonteyner1:mKonteyner2);kt.position.set(x+0.5+k*0.65,0.85,z+0.8);scene.add(kt);}
    });
    // 2. Anadolu Cam Ormanlari (140 Agac) & Karli Dag Zirveleri
    const agMat=new THREE.MeshStandardMaterial({color:0x14532d,roughness:0.85});
    for(let i=0;i<140;i++){
      const il=window.ILLER[i%81],x=window.lonTo3D(il[2])+(Math.random()-0.5)*4.2,z=window.latTo3D(il[3])+(Math.random()-0.5)*2.8;
      const ag=new THREE.Mesh(new THREE.ConeGeometry(0.38,1.25,6),agMat);ag.position.set(x,1.1,z);scene.add(ag);
    }
    [[32.5,37.1,3.2],[34.8,37.5,3.8],[39.5,39.8,4.6],[41.5,39.6,5.2],[43.2,39.2,5.6]].forEach(dg=>{
      const x=window.lonTo3D(dg[0]),z=window.latTo3D(dg[1]),h=dg[2];
      const m=new THREE.Mesh(new THREE.ConeGeometry(h*0.85,h,7),mBeton);m.position.set(x,h/2+0.4,z);scene.add(m);
      const kr=new THREE.Mesh(new THREE.ConeGeometry(h*0.35,h*0.36,7),new THREE.MeshBasicMaterial({color:0xffffff}));kr.position.set(x,h*0.82+0.4,z);scene.add(kr);
    });
  }else{
    // "Tiri Kendin Sur" 3D Otoyol Esyalari: Camiler, Konteynerler, Ahsap Sandiklar, Variller, Koniler, Akaryakit İstasyonu
    const dinamikEsyalar=[];
    for(let z=20;z<860;z+=65){
      const g=new THREE.Group();
      // Konteyner + Ahsap Sandik + Celik Varil + Trafik Konisi
      const kt=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.7,6.2),z%130===0?mKonteyner1:mKonteyner2);kt.position.set(-20,1.35,0);kt.castShadow=true;g.add(kt);
      const sn=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.6,1.6),mSandik);sn.position.set(18.5,0.8,2);sn.castShadow=true;g.add(sn);
      const vr=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,1.25,16),mKonteyner1);vr.position.set(17.2,0.62,4);g.add(vr);
      const kn=new THREE.Mesh(new THREE.ConeGeometry(0.28,0.75,12),new THREE.MeshStandardMaterial({color:0xf97316}));kn.position.set(14.2,0.37,0);g.add(kn);
      // Her 260 metrede bir Cifte Minareli Mermer Cami
      if(z%260===20){
        const gov=new THREE.Mesh(new THREE.BoxGeometry(16,11,16),mMermer);gov.position.set(34,5.5,0);g.add(gov);
        const kub=new THREE.Mesh(new THREE.SphereGeometry(7.5,20,14,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0x334155,metalness:0.7}));kub.position.set(34,11,0);g.add(kub);
        [-9,9].forEach(mx=>{const min=new THREE.Mesh(new THREE.CylinderGeometry(0.75,1.0,28,14),mMermer);min.position.set(34+mx,14,6);g.add(min);const kul=new THREE.Mesh(new THREE.ConeGeometry(0.85,4.8,14),mAltin);kul.position.set(34+mx,30,6);g.add(kul);});
      }
      g.position.z=z;scene.add(g);dinamikEsyalar.push(g);
    }
    return dinamikEsyalar;
  }
};
