window.kurTycoon3D=function(onSehirTikla){
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b1d36);scene.fog=new THREE.FogExp2(0x0b1d36,0.0018);
  const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,0.1,600);camera.position.set(0,66,52);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;document.body.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xf0f9ff,0x1e3a5f,1.35));
  const sun=new THREE.DirectionalLight(0xffffff,1.25);sun.position.set(45,110,55);sun.castShadow=true;scene.add(sun);

  // Aydinlik Lacivert-Mavi Deniz Zemini & Koordinat Izgarasi
  const deniz=new THREE.Mesh(new THREE.PlaneGeometry(600,600),new THREE.MeshStandardMaterial({color:0x0c2748,roughness:0.35,metalness:0.5}));deniz.rotation.x=-Math.PI/2;deniz.position.y=-0.3;scene.add(deniz);
  const grid=new THREE.GridHelper(240,48,0x1d4ed8,0x13325b);grid.position.y=-0.28;scene.add(grid);

  window.lonTo3D=lon=>((lon-35.3)/9.5)*54;
  window.latTo3D=lat=>-((lat-39.0)/3.3)*21;

  // Belirgin, Aydinlik-Mat Yesil/Arduvaz Turkiye Kara Plakasi & Parlak Kiyi Sinir Cizgisi
  const kiyi=[[26.0,40.2],[26.4,41.7],[28.9,41.3],[31.8,41.5],[35.1,42.0],[37.8,41.0],[41.8,41.4],[44.3,40.0],[43.8,37.4],[40.5,36.8],[36.1,36.1],[34.6,36.8],[32.5,36.0],[30.6,36.8],[28.2,36.6],[27.1,38.4],[26.2,39.5]];
  const sh=new THREE.Shape(),sinirNoktalar=[];
  kiyi.forEach((p,i)=>{const x=window.lonTo3D(p[0]),z=-window.latTo3D(p[1]);if(i===0)sh.moveTo(x,z);else sh.lineTo(x,z);sinirNoktalar.push(new THREE.Vector3(x,0.68,-z));});
  sh.closePath();sinirNoktalar.push(sinirNoktalar[0].clone());

  const kara=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:1.4,bevelEnabled:true,bevelSegments:4,bevelSize:0.8,bevelThickness:0.4}),new THREE.MeshStandardMaterial({color:0x2d5a43,roughness:0.68,metalness:0.12}));
  kara.rotation.x=-Math.PI/2;kara.position.y=-0.8;kara.receiveShadow=true;scene.add(kara);

  const sinirLine=new THREE.Line(new THREE.BufferGeometry().setFromPoints(sinirNoktalar),new THREE.LineBasicMaterial({color:0x38bdf8,linewidth:2}));
  scene.add(sinirLine);

  // Turkiye Geneli Karayolu Baglanti Agi
  const yolMat=new THREE.LineBasicMaterial({color:0x64748b,transparent:true,opacity:0.75});
  const ag=[[22,59],[59,34],[34,41],[41,54],[54,81],[81,14],[14,6],[6,71],[71,66],[66,58],[58,24],[24,25],[25,4],[4,76],[25,36],[36,75],[34,77],[77,16],[16,10],[10,17],[10,45],[45,35],[35,9],[9,48],[9,20],[20,15],[15,7],[16,11],[11,26],[26,3],[3,32],[32,7],[3,42],[42,70],[42,68],[68,51],[51,33],[33,1],[1,80],[80,31],[80,27],[27,79],[27,46],[27,63],[63,47],[47,73],[63,21],[21,72],[72,56],[56,13],[13,65],[13,49],[49,12],[12,23],[23,44],[44,38],[38,50],[38,58],[6,18],[18,19],[19,5],[5,60],[60,58],[5,55],[55,52],[52,28],[28,61],[61,53],[53,8],[8,75],[67,74],[74,37],[37,57],[78,18],[43,64],[64,3],[40,50],[2,44],[29,69],[30,65],[62,23]];
  ag.forEach(p=>{
    const a=window.ILLER[p[0]-1],b=window.ILLER[p[1]-1];
    const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(window.lonTo3D(a[2]),0.66,window.latTo3D(a[3])),new THREE.Vector3(window.lonTo3D(b[2]),0.66,window.latTo3D(b[3]))]);
    scene.add(new THREE.Line(g,yolMat));
  });

  // Okunakli Sehir Etiketi Uretici (Kutu yerine temiz metin + koyu kontur)
  function etiketYap(ad,renk,onemli){
    const c=document.createElement("canvas");c.width=240;c.height=48;const x=c.getContext("2d");
    if(onemli){x.fillStyle="rgba(8,15,28,0.92)";x.beginPath();x.roundRect(14,4,212,40,10);x.fill();x.strokeStyle=renk;x.lineWidth=4;x.stroke();}
    x.font=(onemli?"bold 24px":"bold 17px")+" 'Segoe UI',sans-serif";x.textAlign="center";
    x.lineWidth=4;x.strokeStyle="#06101f";x.strokeText(ad,120,32);
    x.fillStyle=onemli?"#ffffff":"#e2e8f0";x.fillText(ad,120,32);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));
    sp.scale.set(onemli?6.6:4.2,onemli?1.32:0.84,1);return sp;
  }

  const sehirObj={},raycaster=new THREE.Raycaster(),mouse=new THREE.Vector2();
  window.ILLER.forEach(il=>{
    const x=window.lonTo3D(il[2]),z=window.latTo3D(il[3]),g=new THREE.Group();
    const pin=new THREE.Mesh(new THREE.SphereGeometry(0.45,16,16),new THREE.MeshStandardMaterial({color:0x38bdf8,emissive:0x0284c7,emissiveIntensity:0.4}));pin.position.y=0.75;g.add(pin);
    const halka=new THREE.Mesh(new THREE.RingGeometry(0.55,0.78,20),new THREE.MeshBasicMaterial({color:0x7dd3fc,side:THREE.DoubleSide}));halka.rotation.x=-Math.PI/2;halka.position.y=0.66;g.add(halka);
    const sp=etiketYap(il[1],"#38bdf8",false);sp.position.set(0,1.75,0.45);g.add(sp);
    g.position.set(x,0.1,z);pin.userData={il};scene.add(g);sehirObj[il[0]]={g,pin,halka,sp,il,aktif:false};
  });

  window.onclick=function(e){
    if(e.target!==renderer.domElement)return;
    mouse.x=(e.clientX/innerWidth)*2-1;mouse.y=-(e.clientY/innerHeight)*2+1;
    raycaster.setFromCamera(mouse,camera);
    const hits=raycaster.intersectObjects(Object.values(sehirObj).map(o=>o.pin));
    if(hits.length>0)onSehirTikla(hits[0].object.userData.il);
  };

  let camAci=0,camDist=64,drag=false,px=0;
  renderer.domElement.onmousedown=e=>{drag=true;px=e.clientX;};window.onmouseup=()=>drag=false;
  window.onmousemove=e=>{if(drag){camAci-=(e.clientX-px)*0.006;px=e.clientX;}};
  renderer.domElement.onwheel=e=>{camDist=Math.max(24,Math.min(110,camDist+e.deltaY*0.04));};

  const tir3DGrup=new THREE.Group(),rotaCizgiGrup=new THREE.Group();scene.add(tir3DGrup);scene.add(rotaCizgiGrup);

  window.guncelle3DHarita=function(subeler,filo){
    const hedefSet=new Set(filo.filter(t=>t.hedef).flatMap(t=>[t.konum,t.hedef]));
    window.ILLER.forEach(il=>{
      const o=sehirObj[il[0]],subeVar=subeler.includes(il[0]),onemli=subeVar||hedefSet.has(il[0]);
      o.pin.material.color.setHex(subeVar?0xfacc15:(hedefSet.has(il[0])?0x10b981:0x38bdf8));
      o.pin.material.emissive.setHex(subeVar?0xca8a04:(hedefSet.has(il[0])?0x059669:0x0284c7));
      o.pin.scale.setScalar(onemli?1.55:0.95);
      o.halka.material.color.setHex(subeVar?0xfef08a:(hedefSet.has(il[0])?0x6ee7b7:0x7dd3fc));
      if(o.aktif!==onemli){o.g.remove(o.sp);o.sp=etiketYap(il[1],subeVar?"#facc15":(onemli?"#10b981":"#38bdf8"),onemli);o.sp.position.set(0,onemli?2.35:1.75,0.45);o.g.add(o.sp);o.aktif=onemli;}
    });
    while(tir3DGrup.children.length)tir3DGrup.remove(tir3DGrup.children[0]);
    while(rotaCizgiGrup.children.length)rotaCizgiGrup.remove(rotaCizgiGrup.children[0]);
    filo.forEach(t=>{
      const il1=window.ILLER[t.konum-1],x1=window.lonTo3D(il1[2]),z1=window.latTo3D(il1[3]);
      let tx=x1,tz=z1,rot=0;
      if(t.hedef){
        const il2=window.ILLER[t.hedef-1],x2=window.lonTo3D(il2[2]),z2=window.latTo3D(il2[3]);
        tx=x1+(x2-x1)*t.ilerleme;tz=z1+(z2-z1)*t.ilerleme;rot=Math.atan2(x2-x1,z2-z1);
        const geo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1,0.95,z1),new THREE.Vector3(tx,0.95,tz),new THREE.Vector3(x2,0.95,z2)]);
        rotaCizgiGrup.add(new THREE.Line(geo,new THREE.LineBasicMaterial({color:0x34d399})));
      }
      const tg=new THREE.Group();
      const k=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.0,1.3),new THREE.MeshStandardMaterial({color:t.renk,metalness:0.6}));k.position.set(0,1.1,0.75);tg.add(k);
      const d=new THREE.Mesh(new THREE.BoxGeometry(1.05,1.15,2.6),new THREE.MeshStandardMaterial({color:0xf8fafc}));d.position.set(0,1.15,-0.95);tg.add(d);
      if(t.hedef){
        const kalan=Math.max(1,Math.round(t.toplamKm*(1-t.ilerleme)));
        const badge=etiketYap("🚛 %"+Math.round(t.ilerleme*100)+" • "+kalan+" km","#10b981",true);badge.position.y=3.1;tg.add(badge);
      }
      tg.position.set(tx,0.4,tz);tg.rotation.y=rot;tir3DGrup.add(tg);
    });
  };
  function anim(){requestAnimationFrame(anim);camera.position.set(Math.sin(camAci)*camDist*0.5,camDist*0.85,Math.cos(camAci)*camDist*0.75);camera.lookAt(0,0,2);renderer.render(scene,camera);}anim();
};
