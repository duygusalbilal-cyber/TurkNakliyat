window.surusModuAc=function(tirObj){
  if(document.getElementById("driveOverlay"))return;
  const ov=document.createElement("div");ov.id="driveOverlay";
  ov.style.cssText="position:fixed;inset:0;background:#050811;z-index:100;display:flex;flex-direction:column";
  ov.innerHTML=`<div style="position:fixed;top:12px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:center;background:rgba(10,16,28,0.92);padding:10px 18px;border-radius:10px;border:1px solid #10b981;z-index:110">
    <div><b style="color:#10b981">🚛 ${tirObj.ad} (${tirObj.sofor})</b> • Rota: <b>${window.ILLER[tirObj.konum-1][1]} ➔ ${tirObj.hedef?window.ILLER[tirObj.hedef-1][1]:"Serbest Sürüş"}</b></div>
    <div style="display:flex;gap:12px;align-items:center"><span id="drvHiz" style="font-weight:bold;color:#38bdf8">0 km/s</span><span id="drvCamBtn" style="background:#0ea5e9;padding:6px 12px;border-radius:6px;cursor:pointer;font-weight:bold">🎥 Kamera (C)</span><button class="btnR" style="width:auto;margin:0;padding:6px 14px" onclick="window.surusModuKapat()">✖ TYCOON HARİTASINA DÖN</button></div>
  </div><div id="drvCanvasWrap" style="width:100%;height:100%"></div>`;
  document.body.appendChild(ov);

  const scn=new THREE.Scene();scn.background=new THREE.Color(0x7dd3fc);scn.fog=new THREE.FogExp2(0x93c5fd,0.0015);
  const cam=new THREE.PerspectiveCamera(56,innerWidth/innerHeight,0.1,900);
  const rnd=new THREE.WebGLRenderer({antialias:true});rnd.setSize(innerWidth,innerHeight);rnd.shadowMap.enabled=true;rnd.toneMapping=THREE.ACESFilmicToneMapping;
  document.getElementById("drvCanvasWrap").appendChild(rnd.domElement);

  const pm=new THREE.PMREMGenerator(rnd),es=new THREE.Scene();es.background=new THREE.Color(0xbae6fd);scn.environment=pm.fromScene(es).texture;
  scn.add(new THREE.HemisphereLight(0xf0f9ff,0x14532d,1.1));
  const sun=new THREE.DirectionalLight(0xfffbeb,1.35);sun.position.set(80,160,60);sun.castShadow=true;scn.add(sun);

  const tl=new THREE.TextureLoader();
  const aDiff=tl.load("assets/asfalt_diff.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,120);t.anisotropy=8;});
  const aNor=tl.load("assets/asfalt_nor.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,120);});
  const aRough=tl.load("assets/asfalt_rough.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,120);});
  const zDiff=tl.load("assets/arazi_diff.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(40,40);});

  const yol=new THREE.Mesh(new THREE.PlaneGeometry(30,2000),new THREE.MeshStandardMaterial({map:aDiff,normalMap:aNor,roughnessMap:aRough,roughness:0.8,metalness:0.15}));
  yol.rotation.x=-Math.PI/2;yol.receiveShadow=true;scn.add(yol);
  const zemin=new THREE.Mesh(new THREE.PlaneGeometry(2000,2000),new THREE.MeshStandardMaterial({map:zDiff,color:0x365314,roughness:0.95}));
  zemin.rotation.x=-Math.PI/2;zemin.position.y=-0.05;scn.add(zemin);

  const objs=[];
  for(let z=-80;z<800;z+=28){
    [-7.2,7.2].forEach(sx=>{const s=new THREE.Mesh(new THREE.PlaneGeometry(0.32,12),new THREE.MeshBasicMaterial({color:0xffffff}));s.rotation.x=-Math.PI/2;s.position.set(sx,0.02,z);scn.add(s);objs.push(s);});
    [-1,1].forEach(y=>{
      const ag=new THREE.Group(),gv=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.4,3.5),new THREE.MeshStandardMaterial({color:0x4a3525}));gv.position.y=1.75;ag.add(gv);
      const tc=new THREE.Mesh(new THREE.ConeGeometry(2.8,7,8),new THREE.MeshStandardMaterial({color:0x14532d}));tc.position.y=5;ag.add(tc);
      ag.position.set(y*(22+(z%15)),0,z);scn.add(ag);objs.push(ag);
    });
  }

  const truck=new THREE.Group(),kMat=new THREE.MeshStandardMaterial({color:tirObj.renk,metalness:0.65,roughness:0.2});
  const kab=new THREE.Mesh(new THREE.BoxGeometry(2.7,3.2,2.9),kMat);kab.position.set(0,2.05,3.8);kab.castShadow=true;truck.add(kab);
  const dorse=new THREE.Mesh(new THREE.BoxGeometry(2.85,3.6,9.4),new THREE.MeshStandardMaterial({color:0xf8fafc,roughness:0.25,metalness:0.2}));dorse.position.set(0,2.35,-2.5);dorse.castShadow=true;truck.add(dorse);
  truck.position.x=7.2;scn.add(truck);

  let hiz=0,kokpit=false,ks={},aktif=true;
  document.getElementById("drvCamBtn").onclick=()=>kokpit=!kokpit;
  const kd=e=>{ks[e.code]=true;if(e.code==="KeyC")kokpit=!kokpit;};const ku=e=>ks[e.code]=false;
  window.addEventListener("keydown",kd);window.addEventListener("keyup",ku);

  window.surusModuKapat=function(){aktif=false;window.removeEventListener("keydown",kd);window.removeEventListener("keyup",ku);ov.remove();};
  function drvLoop(){
    if(!aktif)return;requestAnimationFrame(drvLoop);
    if(ks["KeyW"]||ks["ArrowUp"])hiz=Math.min(hiz+0.03,2.2*tirObj.hiz);
    else if(ks["KeyS"]||ks["ArrowDown"])hiz=Math.max(hiz-0.05,-0.4);
    else hiz*=0.985;
    if(ks["KeyA"]||ks["ArrowLeft"])truck.position.x=Math.min(12,truck.position.x+0.14);
    if(ks["KeyD"]||ks["ArrowRight"])truck.position.x=Math.max(-12,truck.position.x-0.14);
    aDiff.offset.y-=hiz*0.08;aNor.offset.y-=hiz*0.08;
    objs.forEach(o=>{o.position.z-=hiz*2.2;if(o.position.z<-80)o.position.z=800;});
    if(tirObj.hedef&&hiz>0.1){tirObj.ilerleme=Math.min(0.99,tirObj.ilerleme+hiz*0.0004);}
    document.getElementById("drvHiz").innerText=Math.round(Math.abs(hiz)*65)+" km/s";
    if(kokpit){cam.position.set(truck.position.x+0.5,2.8,4.6);cam.lookAt(truck.position.x+0.4,2.4,35);}
    else{cam.position.set(truck.position.x-1.5,6.2,-13);cam.lookAt(truck.position.x,2.3,18);}
    rnd.render(scn,cam);
  }drvLoop();
};
