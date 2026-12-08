window.kurTycoon3D=function(onSehirTikla){
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x38bdf8);scene.fog=new THREE.FogExp2(0x7dd3fc,0.0022);
  const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,0.1,600);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;document.body.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xfef9c3,0x1e3a2f,1.1));
  const sun=new THREE.DirectionalLight(0xfffbeb,1.45);sun.position.set(55,95,45);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);

  // Izometrik Cim Arazi + Beton Lojistik Kampus Tabani + Cevre Otoyolu
  const cim=new THREE.Mesh(new THREE.PlaneGeometry(500,500),new THREE.MeshStandardMaterial({color:0x3f7d3a,roughness:0.9}));cim.rotation.x=-Math.PI/2;cim.position.y=-0.2;cim.receiveShadow=true;scene.add(cim);
  const kampus=new THREE.Mesh(new THREE.BoxGeometry(74,0.4,54),new THREE.MeshStandardMaterial({color:0x475569,roughness:0.85}));kampus.position.set(0,0,0);kampus.receiveShadow=true;scene.add(kampus);
  const otoyol=new THREE.Mesh(new THREE.BoxGeometry(360,0.35,14),new THREE.MeshStandardMaterial({color:0x1e293b,roughness:0.8}));otoyol.position.set(0,-0.02,38);otoyol.receiveShadow=true;scene.add(otoyol);
  const girisYol=new THREE.Mesh(new THREE.BoxGeometry(10,0.38,14),new THREE.MeshStandardMaterial({color:0x334155}));girisYol.position.set(0,0.01,30);scene.add(girisYol);

  // 1. Ana Yonetim Merkezi & Lojistik Depo Binasi (Isometric Tycoon Tarzi)
  const ofis=new THREE.Mesh(new THREE.BoxGeometry(18,8,12),new THREE.MeshStandardMaterial({color:0xf8fafc,roughness:0.4}));ofis.position.set(-22,4.2,-16);ofis.castShadow=true;scene.add(ofis);
  const ofisCam=new THREE.Mesh(new THREE.BoxGeometry(18.2,2.2,12.2),new THREE.MeshStandardMaterial({color:0x0284c7,metalness:0.85,roughness:0.15}));ofisCam.position.set(-22,5.2,-16);scene.add(ofisCam);
  const depo=new THREE.Mesh(new THREE.BoxGeometry(28,7,14),new THREE.MeshStandardMaterial({color:0xe2e8f0,roughness:0.5}));depo.position.set(6,3.7,-16);depo.castShadow=true;scene.add(depo);
  const depoCati=new THREE.Mesh(new THREE.BoxGeometry(29,0.8,15),new THREE.MeshStandardMaterial({color:0xdc2626}));depoCati.position.set(6,7.5,-16);scene.add(depoCati);
  // 2. Akaryakit İstasyonu & Tamir Hangari & Konteyner Sahasi
  const benzinCati=new THREE.Mesh(new THREE.BoxGeometry(12,0.8,9),new THREE.MeshStandardMaterial({color:0xf59e0b}));benzinCati.position.set(27,5.2,12);benzinCati.castShadow=true;scene.add(benzinCati);
  [22,32].forEach(bx=>{const d=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.25,5),new THREE.MeshStandardMaterial({color:0xf8fafc}));d.position.set(bx,2.6,12);scene.add(d);});
  [25,29].forEach(px=>{const p=new THREE.Mesh(new THREE.BoxGeometry(0.9,1.8,0.7),new THREE.MeshStandardMaterial({color:0xdc2626}));p.position.set(px,1.1,12);scene.add(p);});
  const hangar=new THREE.Mesh(new THREE.BoxGeometry(13,6,11),new THREE.MeshStandardMaterial({color:0x1d4ed8,roughness:0.5}));hangar.position.set(-26,3.2,12);hangar.castShadow=true;scene.add(hangar);

  // Konteynerler, Paletler, Citler ve Cevre Agaclari
  [0x1d4ed8,0xdc2626,0x10b981,0xf59e0b].forEach((renk,i)=>{const kt=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.6,6.2),new THREE.MeshStandardMaterial({color:renk}));kt.position.set(23+(i%2)*3.2,1.5,-16+Math.floor(i/2)*7);kt.castShadow=true;scene.add(kt);});
  for(let i=0;i<36;i++){const ang=(i/36)*Math.PI*2,r=46+(i%4)*7;const ag=new THREE.Group(),gv=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.4,2.5),new THREE.MeshStandardMaterial({color:0x5c4033}));gv.position.y=1.2;ag.add(gv);const tc=new THREE.Mesh(new THREE.DodecahedronGeometry(2.2,1),new THREE.MeshStandardMaterial({color:i%2===0?0x15803d:0x166534}));tc.position.y=3.6;tc.castShadow=true;ag.add(tc);ag.position.set(Math.cos(ang)*r,0,Math.sin(ang)*r-6);if(ag.position.z<28)scene.add(ag);}

  // Park Peron Cizgileri (8 Peron)
  for(let p=0;p<8;p++){const px=-14+p*4.2;const ciz=new THREE.Mesh(new THREE.PlaneGeometry(3.4,7.5),new THREE.MeshBasicMaterial({color:0xfacc15,transparent:true,opacity:0.35}));ciz.rotation.x=-Math.PI/2;ciz.position.set(px,0.22,12);scene.add(ciz);}

  // Hareketli Kampus Forklifti
  const fork=new THREE.Group(),fGov=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.1,1.8),new THREE.MeshStandardMaterial({color:0xf59e0b}));fGov.position.y=0.75;fork.add(fGov);fork.position.set(0,0.2,-6);scene.add(fork);
  function rozet(ad,renk,alt){const c=document.createElement("canvas");c.width=260;c.height=58;const x=c.getContext("2d");x.fillStyle="rgba(8,15,28,0.92)";x.beginPath();x.roundRect(8,4,244,50,10);x.fill();x.strokeStyle=renk;x.lineWidth=4;x.stroke();x.font="bold 20px sans-serif";x.textAlign="center";x.fillStyle="#fff";x.fillText(ad,130,27);x.font="bold 15px sans-serif";x.fillStyle="#93c5fd";x.fillText(alt,130,46);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));sp.scale.set(6.8,1.5,1);return sp;}

  // Izometrik Kamera Acisi & Surukle-Yaklastir
  let panX=0,panZ=2,camDist=52,camAci=0.68,drag=false,px=0,py=0;
  renderer.domElement.onmousedown=e=>{drag=true;px=e.clientX;py=e.clientY;};window.onmouseup=()=>drag=false;
  window.onmousemove=e=>{if(!drag)return;if(e.buttons===2){camAci-=(e.clientX-px)*0.008;}else{panX=Math.max(-35,Math.min(35,panX-(e.clientX-px)*0.06));panZ=Math.max(-25,Math.min(35,panZ-(e.clientY-py)*0.06));}px=e.clientX;py=e.clientY;};
  renderer.domElement.oncontextmenu=e=>e.preventDefault();
  renderer.domElement.onwheel=e=>{camDist=Math.max(24,Math.min(85,camDist+e.deltaY*0.03));};

  const tirG=new THREE.Group();scene.add(tirG);
  window.guncelle3DHarita=function(subeler,filo){
    while(tirG.children.length)tirG.remove(tirG.children[0]);
    filo.forEach((t,idx)=>{
      const tg=new THREE.Group();
      const k=new THREE.Mesh(new THREE.BoxGeometry(1.7,2.1,2.2),new THREE.MeshStandardMaterial({color:t.renk,metalness:0.5}));k.position.set(0,1.25,2.4);k.castShadow=true;tg.add(k);
      const d=new THREE.Mesh(new THREE.BoxGeometry(1.8,2.3,5.2),new THREE.MeshStandardMaterial({color:t.dorse==="konteyner"?0x1d4ed8:0xf8fafc}));d.position.set(0,1.35,-1.4);d.castShadow=true;tg.add(d);
      const px=-14+(idx%8)*4.2;
      if(!t.hedef){tg.position.set(px,0.2,12);const b=rozet(t.ad,"#38bdf8","Peronda Hazır");b.position.y=4.2;tg.add(b);}
      else{
        const il2=window.ILLER[t.hedef-1][1];
        if(t.ilerleme<0.15){tg.position.set(px+2,0.2,18+(t.ilerleme/0.15)*20);}
        else if(t.ilerleme>0.85){tg.position.set(px-2,0.2,38-((t.ilerleme-0.85)/0.15)*20);tg.rotation.y=Math.PI;}
        else{const otoyolX=-80+((t.ilerleme-0.15)/0.7)*160;tg.position.set(otoyolX,0.2,38+(idx%2===0?-2.5:2.5));tg.rotation.y=Math.PI/2;}
        const b=rozet("🚛 ➔ "+il2,"#10b981","%"+Math.round(t.ilerleme*100)+" • "+t.yuk);b.position.y=4.4;tg.add(b);
      }
      tirG.add(tg);
    });
  };
  function anim(){requestAnimationFrame(anim);fork.position.x=Math.sin(Date.now()*0.0015)*14;camera.position.set(panX+Math.sin(camAci)*camDist,camDist*0.78,panZ+Math.cos(camAci)*camDist);camera.lookAt(panX,0,panZ);renderer.render(scene,camera);}anim();
};
