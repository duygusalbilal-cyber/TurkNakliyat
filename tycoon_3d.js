window.kurTycoon3D=function(onSehirTikla){
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x06101f);scene.fog=new THREE.FogExp2(0x06101f,0.004);
  const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,0.1,500);camera.position.set(0,68,58);camera.lookAt(0,0,4);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;document.body.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xbae6fd,0x0f172a,0.9));
  const sun=new THREE.DirectionalLight(0xffffff,1.1);sun.position.set(40,90,40);sun.castShadow=true;scene.add(sun);

  const deniz=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshStandardMaterial({color:0x07192e,roughness:0.3,metalness:0.6}));deniz.rotation.x=-Math.PI/2;deniz.position.y=-0.3;scene.add(deniz);
  const kara=new THREE.Mesh(new THREE.BoxGeometry(116,1.2,48),new THREE.MeshStandardMaterial({color:0x143326,roughness:0.85}));kara.position.set(0,-0.2,0);kara.receiveShadow=true;scene.add(kara);

  window.lonTo3D=lon=>((lon-35.3)/9.5)*54;
  window.latTo3D=lat=>-((lat-39.0)/3.3)*21;

  const sehirMeshler={},raycaster=new THREE.Raycaster(),mouse=new THREE.Vector2();
  window.ILLER.forEach(il=>{
    const x=window.lonTo3D(il[2]),z=window.latTo3D(il[3]);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(0.65,0.85,0.6,16),new THREE.MeshStandardMaterial({color:0x38bdf8,metalness:0.5}));
    m.position.set(x,0.6,z);m.userData={il};scene.add(m);sehirMeshler[il[0]]=m;
  });

  window.onclick=function(e){
    if(e.target!==renderer.domElement)return;
    mouse.x=(e.clientX/innerWidth)*2-1;mouse.y=-(e.clientY/innerHeight)*2+1;
    raycaster.setFromCamera(mouse,camera);
    const hits=raycaster.intersectObjects(Object.values(sehirMeshler));
    if(hits.length>0)onSehirTikla(hits[0].object.userData.il);
  };

  let camAci=0,camDist=72,drag=false,px=0;
  renderer.domElement.onmousedown=e=>{drag=true;px=e.clientX;};
  window.onmouseup=()=>drag=false;
  window.onmousemove=e=>{if(drag){camAci-=(e.clientX-px)*0.006;px=e.clientX;}};
  renderer.domElement.onwheel=e=>{camDist=Math.max(32,Math.min(115,camDist+e.deltaY*0.04));};

  const tir3DGrup=new THREE.Group(),rotaCizgiGrup=new THREE.Group();
  scene.add(tir3DGrup);scene.add(rotaCizgiGrup);

  window.guncelle3DHarita=function(subeler,filo){
    window.ILLER.forEach(il=>{
      const m=sehirMeshler[il[0]],subeVar=subeler.includes(il[0]);
      m.material.color.setHex(subeVar?0xfacc15:0x38bdf8);
      m.scale.set(subeVar?1.5:1,subeVar?2.6:1,subeVar?1.5:1);
    });
    while(tir3DGrup.children.length)tir3DGrup.remove(tir3DGrup.children[0]);
    while(rotaCizgiGrup.children.length)rotaCizgiGrup.remove(rotaCizgiGrup.children[0]);
    filo.forEach(t=>{
      const il1=window.ILLER[t.konum-1],x1=window.lonTo3D(il1[2]),z1=window.latTo3D(il1[3]);
      let tx=x1,tz=z1,rot=0;
      if(t.hedef){
        const il2=window.ILLER[t.hedef-1],x2=window.lonTo3D(il2[2]),z2=window.latTo3D(il2[3]);
        tx=x1+(x2-x1)*t.ilerleme;tz=z1+(z2-z1)*t.ilerleme;rot=Math.atan2(x2-x1,z2-z1);
        const geo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1,1.1,z1),new THREE.Vector3(x2,1.1,z2)]);
        rotaCizgiGrup.add(new THREE.Line(geo,new THREE.LineBasicMaterial({color:0x10b981})));
      }
      const tg=new THREE.Group();
      const k=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.9,1.2),new THREE.MeshStandardMaterial({color:t.renk}));k.position.set(0,1.2,0.7);tg.add(k);
      const d=new THREE.Mesh(new THREE.BoxGeometry(0.95,1.05,2.4),new THREE.MeshStandardMaterial({color:0xf8fafc}));d.position.set(0,1.25,-0.9);tg.add(d);
      tg.position.set(tx,0.3,tz);tg.rotation.y=rot;tir3DGrup.add(tg);
    });
  };

  function anim(){requestAnimationFrame(anim);camera.position.set(Math.sin(camAci)*camDist*0.5,camDist*0.85,Math.cos(camAci)*camDist*0.75);camera.lookAt(0,0,2);renderer.render(scene,camera);}anim();
};
