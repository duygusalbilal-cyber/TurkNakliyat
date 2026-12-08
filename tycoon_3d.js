window.kurTycoon3D=function(onSehirTikla){
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x071224);scene.fog=new THREE.FogExp2(0x071224,0.0022);
  const camera=new THREE.PerspectiveCamera(44,innerWidth/innerHeight,0.1,600);camera.position.set(0,66,54);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.toneMapping=THREE.ACESFilmicToneMapping;document.body.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xe0f2fe,0x0f172a,1.05));
  const sun=new THREE.DirectionalLight(0xfffbeb,1.3);sun.position.set(50,110,45);sun.castShadow=true;scene.add(sun);

  const tl=new THREE.TextureLoader();
  const araziTex=tl.load("tr_arazi.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(0.08,0.08);});
  const deniz=new THREE.Mesh(new THREE.PlaneGeometry(600,600),new THREE.MeshStandardMaterial({color:0x06192e,roughness:0.2,metalness:0.8}));deniz.rotation.x=-Math.PI/2;deniz.position.y=-0.35;scene.add(deniz);
  window.lonTo3D=lon=>((lon-35.3)/9.5)*54;window.latTo3D=lat=>-((lat-39.0)/3.3)*21;

  const kiyi=[[26.0,40.2],[26.5,41.7],[28.9,41.3],[31.8,41.5],[35.1,42.0],[37.8,41.0],[41.8,41.4],[44.2,40.0],[43.8,37.5],[40.5,36.8],[36.1,36.2],[34.6,36.8],[32.5,36.1],[30.6,36.8],[28.2,36.7],[27.1,38.4],[26.3,39.5]];
  const sh=new THREE.Shape();kiyi.forEach((p,i)=>{const x=window.lonTo3D(p[0]),z=-window.latTo3D(p[1]);if(i===0)sh.moveTo(x,z);else sh.lineTo(x,z);});sh.closePath();
  const kara=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:true,bevelSegments:4,bevelSize:0.8,bevelThickness:0.5}),new THREE.MeshStandardMaterial({map:araziTex,color:0x1e4633,roughness:0.78,metalness:0.12}));
  kara.rotation.x=-Math.PI/2;kara.position.y=-1.0;kara.receiveShadow=true;scene.add(kara);

  // Ana Karayolu Agi Cizgileri
  const yolMat=new THREE.LineBasicMaterial({color:0x1e3a5f,transparent:true,opacity:0.65});
  [[34,41],[41,6],[6,42],[42,7],[34,16],[16,35],[6,38],[38,25],[25,36],[6,55],[55,61],[1,27],[27,21],[21,65]].forEach(pair=>{
    const a=window.ILLER[pair[0]-1],b=window.ILLER[pair[1]-1];
    const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(window.lonTo3D(a[2]),0.68,window.latTo3D(a[3])),new THREE.Vector3(window.lonTo3D(b[2]),0.68,window.latTo3D(b[3]))]);
    scene.add(new THREE.Line(g,yolMat));
  });

  function etiketYap(ad,renk,buyuk){
    const c=document.createElement("canvas");c.width=220;c.height=52;const x=c.getContext("2d");
    x.fillStyle=buyuk?"rgba(8,15,28,0.94)":"rgba(8,15,28,0.68)";x.fillRect(0,0,220,52);
    x.strokeStyle=renk;x.lineWidth=buyuk?5:2;x.strokeRect(2,2,216,48);
    x.fillStyle=buyuk?"#ffffff":"#cbd5e1";x.font=(buyuk?"bold 24px":"18px")+" sans-serif";x.textAlign="center";x.fillText(ad,110,34);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:buyuk?1:0.72}));
    sp.scale.set(buyuk?6.2:3.8,buyuk?1.45:0.9,1);return sp;
  }

  const sehirObj={},raycaster=new THREE.Raycaster(),mouse=new THREE.Vector2();
  window.ILLER.forEach(il=>{
    const x=window.lonTo3D(il[2]),z=window.latTo3D(il[3]),g=new THREE.Group();
    const bina=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.4,1.2),new THREE.MeshStandardMaterial({color:0x38bdf8,metalness:0.6}));bina.position.y=0.7;g.add(bina);
    const sp=etiketYap(il[1],"#38bdf8",false);sp.position.y=2.6;g.add(sp);
    g.position.set(x,0.4,z);bina.userData={il};scene.add(g);sehirObj[il[0]]={g,bina,sp,il,aktif:false};
  });

  window.onclick=function(e){
    if(e.target!==renderer.domElement)return;
    mouse.x=(e.clientX/innerWidth)*2-1;mouse.y=-(e.clientY/innerHeight)*2+1;
    raycaster.setFromCamera(mouse,camera);
    const hits=raycaster.intersectObjects(Object.values(sehirObj).map(o=>o.bina));
    if(hits.length>0)onSehirTikla(hits[0].object.userData.il);
  };

  let camAci=0,camDist=64,drag=false,px=0;
  renderer.domElement.onmousedown=e=>{drag=true;px=e.clientX;};window.onmouseup=()=>drag=false;
  window.onmousemove=e=>{if(drag){camAci-=(e.clientX-px)*0.006;px=e.clientX;}};
  renderer.domElement.onwheel=e=>{camDist=Math.max(26,Math.min(110,camDist+e.deltaY*0.04));};

  const tir3DGrup=new THREE.Group(),rotaCizgiGrup=new THREE.Group();scene.add(tir3DGrup);scene.add(rotaCizgiGrup);

  window.guncelle3DHarita=function(subeler,filo){
    const hedefSet=new Set(filo.filter(t=>t.hedef).flatMap(t=>[t.konum,t.hedef]));
    window.ILLER.forEach(il=>{
      const o=sehirObj[il[0]],subeVar=subeler.includes(il[0]),onemli=subeVar||hedefSet.has(il[0]);
      o.bina.material.color.setHex(subeVar?0xfacc15:(hedefSet.has(il[0])?0x10b981:0x38bdf8));
      o.bina.scale.set(onemli?1.45:0.9,onemli?2.2:0.9,onemli?1.45:0.9);
      if(o.aktif!==onemli){o.g.remove(o.sp);o.sp=etiketYap(il[1],subeVar?"#facc15":(onemli?"#10b981":"#38bdf8"),onemli);o.sp.position.y=onemli?3.4:2.4;o.g.add(o.sp);o.aktif=onemli;}
    });
    while(tir3DGrup.children.length)tir3DGrup.remove(tir3DGrup.children[0]);
    while(rotaCizgiGrup.children.length)rotaCizgiGrup.remove(rotaCizgiGrup.children[0]);
    filo.forEach(t=>{
      const il1=window.ILLER[t.konum-1],x1=window.lonTo3D(il1[2]),z1=window.latTo3D(il1[3]);
      let tx=x1,tz=z1,rot=0;
      if(t.hedef){
        const il2=window.ILLER[t.hedef-1],x2=window.lonTo3D(il2[2]),z2=window.latTo3D(il2[3]);
        tx=x1+(x2-x1)*t.ilerleme;tz=z1+(z2-z1)*t.ilerleme;rot=Math.atan2(x2-x1,z2-z1);
        const geo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1,1.1,z1),new THREE.Vector3(tx,1.1,tz),new THREE.Vector3(x2,1.1,z2)]);
        rotaCizgiGrup.add(new THREE.Line(geo,new THREE.LineBasicMaterial({color:0x10b981})));
      }
      const tg=new THREE.Group();
      const k=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.0,1.3),new THREE.MeshStandardMaterial({color:t.renk,metalness:0.6}));k.position.set(0,1.1,0.75);tg.add(k);
      const d=new THREE.Mesh(new THREE.BoxGeometry(1.05,1.15,2.6),new THREE.MeshStandardMaterial({color:0xf8fafc}));d.position.set(0,1.15,-0.95);tg.add(d);
      if(t.hedef){
        const kalan=Math.max(1,Math.round(t.toplamKm*(1-t.ilerleme)));
        const badge=etiketYap("🚛 %"+Math.round(t.ilerleme*100)+" ("+kalan+" km)","#10b981",true);badge.position.y=3.2;tg.add(badge);
      }
      tg.position.set(tx,0.4,tz);tg.rotation.y=rot;tir3DGrup.add(tg);
    });
  };
  function anim(){requestAnimationFrame(anim);camera.position.set(Math.sin(camAci)*camDist*0.5,camDist*0.85,Math.cos(camAci)*camDist*0.75);camera.lookAt(0,0,2);renderer.render(scene,camera);}anim();
};
