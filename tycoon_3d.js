window.kurTycoon3D=function(onSehirTikla){
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b162c);scene.fog=new THREE.FogExp2(0x0b162c,0.0032);
  const camera=new THREE.PerspectiveCamera(46,innerWidth/innerHeight,0.1,500);camera.position.set(0,66,56);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;document.body.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xe0f2fe,0x1e293b,0.95));
  const sun=new THREE.DirectionalLight(0xfffbeb,1.2);sun.position.set(45,95,45);sun.castShadow=true;scene.add(sun);

  const deniz=new THREE.Mesh(new THREE.PlaneGeometry(500,500),new THREE.MeshStandardMaterial({color:0x082038,roughness:0.25,metalness:0.7}));deniz.rotation.x=-Math.PI/2;deniz.position.y=-0.4;scene.add(deniz);
  window.lonTo3D=lon=>((lon-35.3)/9.5)*54;
  window.latTo3D=lat=>-((lat-39.0)/3.3)*21;

  // Gercek Turkiye Kiyi Seridi Silueti (ExtrudeGeometry)
  const kiyi=[[26.0,40.2],[26.5,41.7],[28.9,41.3],[31.8,41.5],[35.1,42.0],[37.8,41.0],[41.8,41.4],[44.2,40.0],[43.8,37.5],[40.5,36.8],[36.1,36.2],[34.6,36.8],[32.5,36.1],[30.6,36.8],[28.2,36.7],[27.1,38.4],[26.3,39.5]];
  const sh=new THREE.Shape();
  kiyi.forEach((p,i)=>{const x=window.lonTo3D(p[0]),z=-window.latTo3D(p[1]);if(i===0)sh.moveTo(x,z);else sh.lineTo(x,z);});
  sh.closePath();
  const karaGeo=new THREE.ExtrudeGeometry(sh,{depth:1.4,bevelEnabled:true,bevelSegments:3,bevelSize:0.6,bevelThickness:0.4});
  const kara=new THREE.Mesh(karaGeo,new THREE.MeshStandardMaterial({color:0x1b4332,roughness:0.85}));
  kara.rotation.x=-Math.PI/2;kara.position.y=-0.9;kara.receiveShadow=true;scene.add(kara);

  // Sehir Ismi Tabelasi Uretici
  function etiketYap(ad,renk){
    const c=document.createElement("canvas");c.width=192;c.height=48;const x=c.getContext("2d");
    x.fillStyle="rgba(8,15,28,0.85)";x.fillRect(0,0,192,48);x.strokeStyle=renk;x.lineWidth=4;x.strokeRect(2,2,188,44);
    x.fillStyle="#fff";x.font="bold 22px sans-serif";x.textAlign="center";x.fillText(ad,96,32);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));sp.scale.set(5.2,1.3,1);return sp;
  }

  const sehirMeshler={},raycaster=new THREE.Raycaster(),mouse=new THREE.Vector2();
  window.ILLER.forEach(il=>{
    const x=window.lonTo3D(il[2]),z=window.latTo3D(il[3]);
    const g=new THREE.Group();
    const bina=new THREE.Mesh(new THREE.BoxGeometry(1.4,1.6,1.4),new THREE.MeshStandardMaterial({color:0x38bdf8,metalness:0.5}));bina.position.y=0.8;bina.castShadow=true;g.add(bina);
    const cati=new THREE.Mesh(new THREE.ConeGeometry(1.1,0.8,4),new THREE.MeshStandardMaterial({color:0x0284c7}));cati.position.y=2.0;cati.rotation.y=Math.PI/4;g.add(cati);
    const sp=etiketYap(il[1],"#38bdf8");sp.position.y=3.4;g.add(sp);
    g.position.set(x,0.4,z);bina.userData={il};g.userData={bina,cati,sp};scene.add(g);sehirMeshler[il[0]]=bina;
  });

  window.onclick=function(e){
    if(e.target!==renderer.domElement)return;
    mouse.x=(e.clientX/innerWidth)*2-1;mouse.y=-(e.clientY/innerHeight)*2+1;
    raycaster.setFromCamera(mouse,camera);
    const hits=raycaster.intersectObjects(Object.values(sehirMeshler));
    if(hits.length>0)onSehirTikla(hits[0].object.userData.il);
  };

  let camAci=0,camDist=68,drag=false,px=0;
  renderer.domElement.onmousedown=e=>{drag=true;px=e.clientX;};
  window.onmouseup=()=>drag=false;
  window.onmousemove=e=>{if(drag){camAci-=(e.clientX-px)*0.006;px=e.clientX;}};
  renderer.domElement.onwheel=e=>{camDist=Math.max(28,Math.min(115,camDist+e.deltaY*0.04));};

  const tir3DGrup=new THREE.Group(),rotaCizgiGrup=new THREE.Group();
  scene.add(tir3DGrup);scene.add(rotaCizgiGrup);

  window.guncelle3DHarita=function(subeler,filo){
    window.ILLER.forEach(il=>{
      const m=sehirMeshler[il[0]],subeVar=subeler.includes(il[0]);
      m.material.color.setHex(subeVar?0xfacc15:0x38bdf8);
      m.scale.set(subeVar?1.4:1,subeVar?2.2:1,subeVar?1.4:1);
    });
    while(tir3DGrup.children.length)tir3DGrup.remove(tir3DGrup.children[0]);
    while(rotaCizgiGrup.children.length)rotaCizgiGrup.remove(rotaCizgiGrup.children[0]);
    filo.forEach(t=>{
      const il1=window.ILLER[t.konum-1],x1=window.lonTo3D(il1[2]),z1=window.latTo3D(il1[3]);
      let tx=x1,tz=z1,rot=0;
      if(t.hedef){
        const il2=window.ILLER[t.hedef-1],x2=window.lonTo3D(il2[2]),z2=window.latTo3D(il2[3]);
        tx=x1+(x2-x1)*t.ilerleme;tz=z1+(z2-z1)*t.ilerleme;rot=Math.atan2(x2-x1,z2-z1);
        const geo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1,1.0,z1),new THREE.Vector3(x2,1.0,z2)]);
        rotaCizgiGrup.add(new THREE.Line(geo,new THREE.LineBasicMaterial({color:0x10b981})));
      }
      const tg=new THREE.Group();
      const k=new THREE.Mesh(new THREE.BoxGeometry(0.95,0.95,1.25),new THREE.MeshStandardMaterial({color:t.renk}));k.position.set(0,1.1,0.75);tg.add(k);
      const d=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.1,2.5),new THREE.MeshStandardMaterial({color:0xf8fafc}));d.position.set(0,1.15,-0.95);tg.add(d);
      tg.position.set(tx,0.4,tz);tg.rotation.y=rot;tir3DGrup.add(tg);
    });
  };
  function anim(){requestAnimationFrame(anim);camera.position.set(Math.sin(camAci)*camDist*0.5,camDist*0.85,Math.cos(camAci)*camDist*0.75);camera.lookAt(0,0,2);renderer.render(scene,camera);}anim();
};
