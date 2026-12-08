window.kurTycoon3D=function(){
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x162238);scene.fog=new THREE.FogExp2(0x162238,0.002);
  const camera=new THREE.PerspectiveCamera(40,innerWidth/innerHeight,0.1,500);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;document.body.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xfef9c3,0x0f172a,1.25));
  const sun=new THREE.DirectionalLight(0xfffbeb,1.4);sun.position.set(50,90,45);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);

  // Izometrik Zemin, Sari Guvenlik Seritleri, Ofis ve Depo Bolmeleri (Overcrowd Tarzi)
  const cim=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshStandardMaterial({color:0x366b43,roughness:0.9}));cim.rotation.x=-Math.PI/2;cim.position.y=-0.25;scene.add(cim);
  const anaPlaka=new THREE.Mesh(new THREE.BoxGeometry(72,0.4,34),new THREE.MeshStandardMaterial({color:0xdbeafe,roughness:0.6}));anaPlaka.position.set(2,0.05,0);anaPlaka.receiveShadow=true;scene.add(anaPlaka);
  const sariSerit=new THREE.Mesh(new THREE.PlaneGeometry(70,1.2),new THREE.MeshBasicMaterial({color:0xfacc15}));sariSerit.rotation.x=-Math.PI/2;sariSerit.position.set(2,0.27,13);scene.add(sariSerit);
  const otoyol=new THREE.Mesh(new THREE.BoxGeometry(340,0.3,12),new THREE.MeshStandardMaterial({color:0x0f172a}));otoyol.position.set(0,-0.05,28);scene.add(otoyol);

  // Duvarlar ve Kirmizi Varilli Yakit/Bakim Alani
  const dMat=new THREE.MeshStandardMaterial({color:0xf8fafc,roughness:0.4});
  const arkaD=new THREE.Mesh(new THREE.BoxGeometry(72,5.5,0.6),dMat);arkaD.position.set(2,2.8,-17);arkaD.castShadow=true;scene.add(arkaD);
  const solD=new THREE.Mesh(new THREE.BoxGeometry(0.6,5.5,34),dMat);solD.position.set(-34,2.8,0);solD.castShadow=true;scene.add(solD);
  [[-31,-13],[-28,-13],[-31,-10],[-28,-10]].forEach(v=>{const vr=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,1.5,16),new THREE.MeshStandardMaterial({color:0xdc2626}));vr.position.set(v[0],1.0,v[1]);vr.castShadow=true;scene.add(vr);});

  // Gercek CC0 GLB Modellerini Sahneye Yukle (Kamyon, Koltuk, Insan)
  let glbKamyon=null,glbKoltuk=null;
  if(THREE.GLTFLoader){
    const ld=new THREE.GLTFLoader();
    ld.load("assets/kamyon_3d.glb",g=>{glbKamyon=g.scene;glbKamyon.scale.set(1.4,1.4,1.4);},undefined,()=>{});
    ld.load("assets/koltuk_3d.glb",g=>{glbKoltuk=g.scene;glbKoltuk.scale.set(2.2,2.2,2.2);},undefined,()=>{});
    ld.load("assets/insan_3d.glb",g=>{const m=g.scene;m.scale.set(1.5,1.5,1.5);m.position.set(-10,0.25,6);scene.add(m);},undefined,()=>{});
  }

  const masaNoktalar=[[-22,1.2,-8],[-22,1.2,1],[-13,1.2,-8],[-13,1.2,1],[-4,1.2,-8],[-4,1.2,1]];
  masaNoktalar.forEach(pt=>{const ms=new THREE.Mesh(new THREE.BoxGeometry(3.4,0.2,1.8),new THREE.MeshStandardMaterial({color:0x92400e}));ms.position.set(pt[0],pt[1],pt[2]);scene.add(ms);const pc=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.7,0.12),new THREE.MeshBasicMaterial({color:0x38bdf8}));pc.position.set(pt[0],pt[1]+0.55,pt[2]-0.3);scene.add(pc);});

  function etiket(ad,renk,alt){const c=document.createElement("canvas");c.width=250;c.height=54;const x=c.getContext("2d");x.fillStyle="rgba(8,15,28,0.92)";x.beginPath();x.roundRect(8,4,234,46,10);x.fill();x.strokeStyle=renk;x.lineWidth=4;x.stroke();x.font="bold 19px sans-serif";x.textAlign="center";x.fillStyle="#fff";x.fillText(ad,125,25);x.font="bold 14px sans-serif";x.fillStyle="#93c5fd";x.fillText(alt,125,43);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));sp.scale.set(6.4,1.38,1);return sp;}

  const personelG=new THREE.Group(),tirG=new THREE.Group(),dekorG=new THREE.Group();scene.add(personelG);scene.add(tirG);scene.add(dekorG);

  window.guncelle3DHarita=function(subeler,filo,personelList,odalar,dekorlar){
    while(dekorG.children.length)dekorG.remove(dekorG.children[0]);
    if(dekorlar){
      if(dekorlar.kahve){const km=new THREE.Mesh(new THREE.BoxGeometry(1.6,2.2,1.2),new THREE.MeshStandardMaterial({color:0x78350f}));km.position.set(-31,1.35,4);dekorG.add(km);const lb=etiket("☕ KAHVE KÖŞESİ","#f59e0b","+%12 Moral");lb.position.set(-31,3.6,4);dekorG.add(lb);}
      if(dekorlar.bilardo){const bm=new THREE.Mesh(new THREE.BoxGeometry(3.8,1.1,2.2),new THREE.MeshStandardMaterial({color:0x15803d}));bm.position.set(-16,0.8,9);dekorG.add(bm);const lb=etiket("🎱 BİLARDO MASASI","#10b981","+%18 Verim");lb.position.set(-16,2.8,9);dekorG.add(lb);}
      if(dekorlar.koltuk){if(glbKoltuk){const kl=glbKoltuk.clone();kl.position.set(-5,0.25,9);dekorG.add(kl);}else{const kl=new THREE.Mesh(new THREE.BoxGeometry(3.2,1.1,1.4),new THREE.MeshStandardMaterial({color:0x1d4ed8}));kl.position.set(-5,0.8,9);dekorG.add(kl);}const lb=etiket("🛋️ VIP KOLTUKLAR","#38bdf8","+%20 Prestij");lb.position.set(-5,2.8,9);dekorG.add(lb);}
    }
    while(personelG.children.length)personelG.remove(personelG.children[0]);
    (personelList||[]).forEach((p,i)=>{const pt=masaNoktalar[i%masaNoktalar.length],pg=new THREE.Group(),gov=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.4,1.2,12),new THREE.MeshStandardMaterial({color:p.renk||0x38bdf8}));gov.position.y=0.9;pg.add(gov);const kaf=new THREE.Mesh(new THREE.SphereGeometry(0.3,12,12),new THREE.MeshStandardMaterial({color:0xfde68a}));kaf.position.y=1.75;pg.add(kaf);const lb=etiket(p.ad,p.renkStr||"#38bdf8",p.gorev);lb.position.y=3.1;pg.add(lb);pg.position.set(pt[0],0.3,pt[2]+0.8);personelG.add(pg);});

    while(tirG.children.length)tirG.remove(tirG.children[0]);
    filo.forEach((t,idx)=>{
      const tg=glbKamyon?glbKamyon.clone():new THREE.Group();
      if(!glbKamyon){const k=new THREE.Mesh(new THREE.BoxGeometry(1.7,2.1,2.2),new THREE.MeshStandardMaterial({color:t.renk}));k.position.set(0,1.25,2.4);tg.add(k);const d=new THREE.Mesh(new THREE.BoxGeometry(1.8,2.3,5.2),new THREE.MeshStandardMaterial({color:0xf8fafc}));d.position.set(0,1.35,-1.4);tg.add(d);}
      const px=8+(idx%6)*4.8;
      if(!t.hedef){tg.position.set(px,0.25,2);const b=etiket(t.ad,"#38bdf8","Peronda Hazır");b.position.y=4.2;tg.add(b);}
      else{const il2=window.ILLER[t.hedef-1][1];if(t.ilerleme<0.15)tg.position.set(px,0.25,8+(t.ilerleme/0.15)*20);else if(t.ilerleme>0.85){tg.position.set(px,0.25,28-((t.ilerleme-0.85)/0.15)*20);tg.rotation.y=Math.PI;}else{tg.position.set(-75+((t.ilerleme-0.15)/0.7)*150,0.25,28+(idx%2===0?-2:2));tg.rotation.y=Math.PI/2;}const b=etiket("🚛 ➔ "+il2,"#10b981","%"+Math.round(t.ilerleme*100));b.position.y=4.4;tg.add(b);}
      tirG.add(tg);
    });
  };

  let panX=0,panZ=2,camDist=46,camAci=0.58,drag=false,px=0,py=0;
  renderer.domElement.onmousedown=e=>{drag=true;px=e.clientX;py=e.clientY;};window.onmouseup=()=>drag=false;
  window.onmousemove=e=>{if(!drag)return;if(e.buttons===2)camAci-=(e.clientX-px)*0.008;else{panX=Math.max(-30,Math.min(35,panX-(e.clientX-px)*0.06));panZ=Math.max(-20,Math.min(30,panZ-(e.clientY-py)*0.06));}px=e.clientX;py=e.clientY;};
  renderer.domElement.oncontextmenu=e=>e.preventDefault();renderer.domElement.onwheel=e=>{camDist=Math.max(22,Math.min(80,camDist+e.deltaY*0.03));};
    let molaTimer=0;
  function anim(){
    requestAnimationFrame(anim);
    molaTimer+=0.015;
    personelG.children.forEach((pg,idx)=>{
      const faz=(molaTimer+idx*1.7)%12;
      if(faz>8.5&&faz<10.5){pg.position.x+=( -30 - pg.position.x)*0.04;pg.position.z+=( 4 - pg.position.z)*0.04;}
      else if(faz>=10.5){pg.position.x+=( -16 - pg.position.x)*0.04;pg.position.z+=( 8.5 - pg.position.z)*0.04;}
      else{const pt=masaNoktalar[idx%masaNoktalar.length];pg.position.x+=(pt[0]-pg.position.x)*0.05;pg.position.z+=((pt[2]+0.8)-pg.position.z)*0.05;}
    });
    camera.position.set(panX+Math.sin(camAci)*camDist,camDist*0.76,panZ+Math.cos(camAci)*camDist);
    camera.lookAt(panX,0,panZ);renderer.render(scene,camera);
  }anim();
};

