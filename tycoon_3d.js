window.kurTycoon3D=function(onSehirTikla){
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x09162a);scene.fog=new THREE.FogExp2(0x09162a,0.0026);
  const camera=new THREE.PerspectiveCamera(45,innerWidth/innerHeight,0.1,600);camera.position.set(0,66,56);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.toneMapping=THREE.ACESFilmicToneMapping;document.body.appendChild(renderer.domElement);

  const pmrem=new THREE.PMREMGenerator(renderer),es=new THREE.Scene();es.background=new THREE.Color(0x38bdf8);scene.environment=pmrem.fromScene(es).texture;
  scene.add(new THREE.HemisphereLight(0xbae6fd,0x0f172a,1.0));
  const sun=new THREE.DirectionalLight(0xfffbeb,1.35);sun.position.set(50,110,45);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);

  const tl=new THREE.TextureLoader();
  const araziTex=tl.load("tr_arazi.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(0.08,0.08);});
  const araziNor=tl.load("tr_arazi_nor.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(0.08,0.08);});

  const deniz=new THREE.Mesh(new THREE.PlaneGeometry(600,600),new THREE.MeshStandardMaterial({color:0x061c33,roughness:0.18,metalness:0.82}));deniz.rotation.x=-Math.PI/2;deniz.position.y=-0.35;scene.add(deniz);
  window.lonTo3D=lon=>((lon-35.3)/9.5)*54;
  window.latTo3D=lat=>-((lat-39.0)/3.3)*21;

  // Gercekci Uydu Dokulu ve Kabartmali Turkiye Kiyi Haritasi
  const kiyi=[[26.0,40.2],[26.5,41.7],[28.9,41.3],[31.8,41.5],[35.1,42.0],[37.8,41.0],[41.8,41.4],[44.2,40.0],[43.8,37.5],[40.5,36.8],[36.1,36.2],[34.6,36.8],[32.5,36.1],[30.6,36.8],[28.2,36.7],[27.1,38.4],[26.3,39.5]];
  const sh=new THREE.Shape();
  kiyi.forEach((p,i)=>{const x=window.lonTo3D(p[0]),z=-window.latTo3D(p[1]);if(i===0)sh.moveTo(x,z);else sh.lineTo(x,z);});
  sh.closePath();
  const karaGeo=new THREE.ExtrudeGeometry(sh,{depth:1.6,bevelEnabled:true,bevelSegments:4,bevelSize:0.8,bevelThickness:0.5});
  const kara=new THREE.Mesh(karaGeo,new THREE.MeshStandardMaterial({map:araziTex,normalMap:araziNor,color:0x3f6212,roughness:0.82,metalness:0.1}));
  kara.rotation.x=-Math.PI/2;kara.position.y=-1.0;kara.receiveShadow=true;scene.add(kara);

  // Cevre Esyalari: Karli Dag Sirasi (Toroslar & Dogu Anadolu), Ruzgar Turbinleri, Liman Vincleri ve Cam Ormanlari
  const dagMat=new THREE.MeshStandardMaterial({map:araziTex,color:0x475569,roughness:0.9}),karMat=new THREE.MeshStandardMaterial({color:0xf8fafc,roughness:0.5}),agacMat=new THREE.MeshStandardMaterial({color:0x14532d,roughness:0.85});
  [[32.5,37.1,3.2],[34.8,37.5,3.8],[39.5,39.8,4.6],[41.5,39.6,5.2],[43.2,39.2,5.6],[31.5,40.7,3.0],[37.2,39.5,3.5]].forEach(d=>{
    const x=window.lonTo3D(d[0]),z=window.latTo3D(d[1]),h=d[2];
    const dag=new THREE.Mesh(new THREE.ConeGeometry(h*0.9,h,7),dagMat);dag.position.set(x,h/2+0.3,z);dag.castShadow=true;scene.add(dag);
    const kar=new THREE.Mesh(new THREE.ConeGeometry(h*0.36,h*0.38,7),karMat);kar.position.set(x,h*0.82+0.3,z);scene.add(kar);
  });

  // Karadeniz & Bati Anadolu Cam Ormanlari + Ruzgar Turbinleri (Izmir/Balikesir) + Liman Vincleri (Istanbul/Mersin/Izmir)
  const pervaneler=[];
  [10,17,35,45].forEach(id=>{
    const il=window.ILLER[id-1],x=window.lonTo3D(il[2])-1.8,z=window.latTo3D(il[3])+0.8;
    const direk=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.14,3.8),new THREE.MeshStandardMaterial({color:0xf8fafc,metalness:0.7}));direk.position.set(x,2.2,z);scene.add(direk);
    const perv=new THREE.Group();for(let k=0;k<3;k++){const kanat=new THREE.Mesh(new THREE.BoxGeometry(0.12,1.6,0.04),new THREE.MeshBasicMaterial({color:0xffffff}));kanat.position.y=0.7;const p=new THREE.Group();p.add(kanat);p.rotation.z=k*(Math.PI*2/3);perv.add(p);}
    perv.position.set(x,4.0,z+0.15);scene.add(perv);pervaneler.push(perv);
  });
  [33,34,35,55,61].forEach(id=>{
    const il=window.ILLER[id-1],x=window.lonTo3D(il[2])+1.6,z=window.latTo3D(il[3])-0.6;
    const vinc=new THREE.Mesh(new THREE.BoxGeometry(0.3,3.2,0.3),new THREE.MeshStandardMaterial({color:0xf59e0b,metalness:0.8}));vinc.position.set(x,1.9,z);scene.add(vinc);
    const kol=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.22,0.25),new THREE.MeshStandardMaterial({color:0xdc2626}));kol.position.set(x+0.8,3.4,z);scene.add(kol);
  });
  for(let i=0;i<90;i++){
    const il=window.ILLER[i%81],x=window.lonTo3D(il[2])+(Math.random()-0.5)*4.5,z=window.latTo3D(il[3])+(Math.random()-0.5)*3.2;
    const ag=new THREE.Mesh(new THREE.ConeGeometry(0.45,1.4,6),agacMat);ag.position.set(x,1.0,z);scene.add(ag);
  }

  function etiketYap(ad,renk){
    const c=document.createElement("canvas");c.width=192;c.height=48;const x=c.getContext("2d");
    x.fillStyle="rgba(8,15,28,0.88)";x.fillRect(0,0,192,48);x.strokeStyle=renk;x.lineWidth=4;x.strokeRect(2,2,188,44);
    x.fillStyle="#fff";x.font="bold 22px sans-serif";x.textAlign="center";x.fillText(ad,96,32);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));sp.scale.set(5.0,1.25,1);return sp;
  }

  const sehirMeshler={},raycaster=new THREE.Raycaster(),mouse=new THREE.Vector2();
  window.ILLER.forEach(il=>{
    const x=window.lonTo3D(il[2]),z=window.latTo3D(il[3]),g=new THREE.Group();
    const bina=new THREE.Mesh(new THREE.BoxGeometry(1.35,1.6,1.35),new THREE.MeshStandardMaterial({color:0x38bdf8,metalness:0.6,roughness:0.25}));bina.position.y=0.8;bina.castShadow=true;g.add(bina);
    const cati=new THREE.Mesh(new THREE.ConeGeometry(1.05,0.8,4),new THREE.MeshStandardMaterial({color:0x0284c7}));cati.position.y=2.0;cati.rotation.y=Math.PI/4;g.add(cati);
    const sp=etiketYap(il[1],"#38bdf8");sp.position.y=3.3;g.add(sp);
    g.position.set(x,0.4,z);bina.userData={il};scene.add(g);sehirMeshler[il[0]]=bina;
  });

  window.onclick=function(e){
    if(e.target!==renderer.domElement)return;
    mouse.x=(e.clientX/innerWidth)*2-1;mouse.y=-(e.clientY/innerHeight)*2+1;
    raycaster.setFromCamera(mouse,camera);
    const hits=raycaster.intersectObjects(Object.values(sehirMeshler));
    if(hits.length>0)onSehirTikla(hits[0].object.userData.il);
  };

  let camAci=0,camDist=66,drag=false,px=0;
  renderer.domElement.onmousedown=e=>{drag=true;px=e.clientX;};
  window.onmouseup=()=>drag=false;
  window.onmousemove=e=>{if(drag){camAci-=(e.clientX-px)*0.006;px=e.clientX;}};
  renderer.domElement.onwheel=e=>{camDist=Math.max(26,Math.min(115,camDist+e.deltaY*0.04));};

  const tir3DGrup=new THREE.Group(),rotaCizgiGrup=new THREE.Group();
  scene.add(tir3DGrup);scene.add(rotaCizgiGrup);

  window.guncelle3DHarita=function(subeler,filo){
    window.ILLER.forEach(il=>{
      const m=sehirMeshler[il[0]],subeVar=subeler.includes(il[0]);
      m.material.color.setHex(subeVar?0xfacc15:0x38bdf8);
      m.scale.set(subeVar?1.4:1,subeVar?2.3:1,subeVar?1.4:1);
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
      const k=new THREE.Mesh(new THREE.BoxGeometry(0.95,0.95,1.25),new THREE.MeshStandardMaterial({color:t.renk,metalness:0.6}));k.position.set(0,1.1,0.75);tg.add(k);
      const d=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.1,2.5),new THREE.MeshStandardMaterial({color:0xf8fafc,metalness:0.3}));d.position.set(0,1.15,-0.95);tg.add(d);
      tg.position.set(tx,0.4,tz);tg.rotation.y=rot;tir3DGrup.add(tg);
    });
  };
  function anim(){requestAnimationFrame(anim);pervaneler.forEach(p=>p.rotation.z+=0.03);camera.position.set(Math.sin(camAci)*camDist*0.5,camDist*0.85,Math.cos(camAci)*camDist*0.75);camera.lookAt(0,0,2);renderer.render(scene,camera);}anim();
};
