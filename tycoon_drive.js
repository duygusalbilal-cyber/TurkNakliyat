window.surusModuAc=function(tirObj){
  if(document.getElementById("driveOverlay"))return;
  const ov=document.createElement("div");ov.id="driveOverlay";
  ov.style.cssText="position:fixed;inset:0;background:#091526;z-index:100;display:flex;flex-direction:column";
  ov.innerHTML=`<div style="position:fixed;top:12px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:center;background:rgba(10,16,28,0.92);padding:10px 18px;border-radius:10px;border:1px solid #10b981;z-index:110">
    <div><b style="color:#10b981">🚛 ${tirObj.ad} (${tirObj.sofor})</b> • Rota: <b>${window.ILLER[tirObj.konum-1][1]} ➔ ${tirObj.hedef?window.ILLER[tirObj.hedef-1][1]:"Serbest Sürüş"}</b></div>
    <div style="display:flex;gap:12px;align-items:center"><span id="drvHiz" style="font-weight:bold;color:#38bdf8">0 km/s</span><span id="drvCamBtn" style="background:#0ea5e9;padding:6px 12px;border-radius:6px;cursor:pointer;font-weight:bold">🎥 Kokpit / Dış (C)</span><button class="btnR" style="width:auto;margin:0;padding:6px 14px" onclick="window.surusModuKapat()">✖ TYCOON HARİTASINA DÖN</button></div>
  </div><div id="drvCanvasWrap" style="width:100%;height:100%"></div>`;
  document.body.appendChild(ov);

  const scn=new THREE.Scene();scn.background=new THREE.Color(0x7dd3fc);scn.fog=new THREE.FogExp2(0x93c5fd,0.0014);
  const cam=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,0.1,950);
  const rnd=new THREE.WebGLRenderer({antialias:true});rnd.setSize(innerWidth,innerHeight);rnd.shadowMap.enabled=true;rnd.shadowMap.type=THREE.PCFSoftShadowMap;rnd.toneMapping=THREE.ACESFilmicToneMapping;
  document.getElementById("drvCanvasWrap").appendChild(rnd.domElement);

  const pm=new THREE.PMREMGenerator(rnd),es=new THREE.Scene();es.background=new THREE.Color(0xbae6fd);scn.environment=pm.fromScene(es).texture;
  scn.add(new THREE.HemisphereLight(0xf0f9ff,0x1e3a2f,1.05));
  const sun=new THREE.DirectionalLight(0xfffbeb,1.35);sun.position.set(85,165,65);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scn.add(sun);

  const tl=new THREE.TextureLoader();
  const aDiff=tl.load("assets/asfalt_4k_diff.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,140);t.anisotropy=8;});
  const aNor=tl.load("assets/asfalt_4k_nor.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,140);});
  const aRough=tl.load("assets/asfalt_4k_rough.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,140);});
  const zDiff=tl.load("assets/arazi_4k_diff.jpg",t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(50,50);});

  const yol=new THREE.Mesh(new THREE.PlaneGeometry(31,2200),new THREE.MeshStandardMaterial({map:aDiff,normalMap:aNor,roughnessMap:aRough,roughness:0.78,metalness:0.16}));
  yol.rotation.x=-Math.PI/2;yol.receiveShadow=true;scn.add(yol);
  const zemin=new THREE.Mesh(new THREE.PlaneGeometry(2400,2400),new THREE.MeshStandardMaterial({map:zDiff,color:0x365314,roughness:0.94}));
  zemin.rotation.x=-Math.PI/2;zemin.position.y=-0.05;zemin.receiveShadow=true;scn.add(zemin);

  const celikMat=new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:0.82,roughness:0.25}),betonMat=new THREE.MeshStandardMaterial({color:0x64748b,roughness:0.85});
  const refuj=new THREE.Mesh(new THREE.BoxGeometry(0.95,1.05,2200),betonMat);refuj.position.set(0,0.52,400);scn.add(refuj);
  [-15,15].forEach(bx=>{const b=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.85,2200),celikMat);b.position.set(bx,0.45,400);scn.add(b);});
  [-13.8,13.8].forEach(ex=>{const e=new THREE.Mesh(new THREE.PlaneGeometry(0.28,2200),new THREE.MeshBasicMaterial({color:0xf59e0b}));e.rotation.x=-Math.PI/2;e.position.set(ex,0.02,400);scn.add(e);});

  // Ufukta Karli Dag Silsilesi
  for(let i=0;i<20;i++){const h=65+Math.random()*65,r=55+Math.random()*45,ang=(i/20)*Math.PI*2;const dg=new THREE.Mesh(new THREE.ConeGeometry(r,h,7),new THREE.MeshStandardMaterial({color:0x334155,roughness:0.9}));dg.position.set(Math.cos(ang)*520,h/2-4,Math.sin(ang)*520+260);scn.add(dg);const kr=new THREE.Mesh(new THREE.ConeGeometry(r*0.36,h*0.36,7),new THREE.MeshStandardMaterial({color:0xf8fafc}));kr.position.set(dg.position.x,h*0.82-4,dg.position.z);scn.add(kr);}

  const objs=[];const tonEsya=window.ekleTonlarcaEsya?window.ekleTonlarcaEsya(scn,"surus"):[];
  for(let z=-80;z<880;z+=26){
    [-7.2,7.2].forEach(sx=>{const s=new THREE.Mesh(new THREE.PlaneGeometry(0.32,12),new THREE.MeshBasicMaterial({color:0xffffff}));s.rotation.x=-Math.PI/2;s.position.set(sx,0.02,z);scn.add(s);objs.push(s);});
    [-1,1].forEach(y=>{
      const d=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.22,10.5),celikMat);d.position.set(y*15.5,5.25,z);scn.add(d);objs.push(d);
      const ag=new THREE.Group(),gv=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.42,3.6),new THREE.MeshStandardMaterial({color:0x3e2723}));gv.position.y=1.8;ag.add(gv);
      [4.0,5.8,7.6].forEach((ky,idx)=>{const tc=new THREE.Mesh(new THREE.ConeGeometry(3.1-idx*0.65,3.3,9),new THREE.MeshStandardMaterial({color:idx%2===0?0x14532d:0x166534,roughness:0.85}));tc.position.y=ky;tc.castShadow=true;ag.add(tc);});
      ag.position.set(y*(22+(z%18)),0,z);scn.add(ag);objs.push(ag);
    });
  }

  // Detayli Cekici & Dorse
  const truck=new THREE.Group(),kMat=new THREE.MeshStandardMaterial({color:tirObj.renk,metalness:0.65,roughness:0.2}),koyu=new THREE.MeshStandardMaterial({color:0x111827,metalness:0.8}),krom=new THREE.MeshStandardMaterial({color:0xf8fafc,metalness:0.95,roughness:0.08});
  const kab=new THREE.Mesh(new THREE.BoxGeometry(2.72,3.2,2.95),kMat);kab.position.set(0,2.05,3.8);kab.castShadow=true;truck.add(kab);
  const ruz=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.42,2.7,16,1,false,0,Math.PI),kMat);ruz.rotation.z=Math.PI/2;ruz.rotation.y=Math.PI/2;ruz.position.set(0,3.65,3.6);truck.add(ruz);
  const burun=new THREE.Mesh(new THREE.BoxGeometry(2.7,1.5,1.25),kMat);burun.position.set(0,1.15,5.42);truck.add(burun);
  const panjur=new THREE.Mesh(new THREE.BoxGeometry(2.15,1.15,0.14),koyu);panjur.position.set(0,1.1,6.05);truck.add(panjur);
  const onCam=new THREE.Mesh(new THREE.BoxGeometry(2.46,1.18,0.1),new THREE.MeshStandardMaterial({color:0x020617,metalness:0.95,roughness:0.05}));onCam.position.set(0,2.62,5.28);truck.add(onCam);
  [-1.5,1.5].forEach(x=>{const ay=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.78,0.26),koyu);ay.position.set(x,2.45,4.9);truck.add(ay);const eg=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.11,3.9),krom);eg.position.set(x*0.88,2.45,2.32);truck.add(eg);const dp=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.36,1.8,16),krom);dp.rotation.x=Math.PI/2;dp.position.set(x*0.8,0.85,1.7);truck.add(dp);});

  const dCan=document.createElement("canvas");dCan.width=512;dCan.height=256;const dx=dCan.getContext("2d");dx.fillStyle="#f8fafc";dx.fillRect(0,0,512,256);dx.fillStyle="#dc2626";dx.fillRect(0,95,512,65);dx.fillStyle="#fff";dx.font="bold 44px sans-serif";dx.textAlign="center";dx.fillText("TÜRK NAKLİYAT",256,142);
  const dorse=tirObj.dorse==="tanker"?new THREE.Mesh(new THREE.CylinderGeometry(1.48,1.48,9.4,32),new THREE.MeshStandardMaterial({color:0xf1f5f9,metalness:0.92,roughness:0.1})):new THREE.Mesh(new THREE.BoxGeometry(2.84,3.62,9.4),new THREE.MeshStandardMaterial({map:tirObj.dorse==="frigo"?new THREE.CanvasTexture(dCan):null,color:tirObj.dorse==="konteyner"?0x1d4ed8:(tirObj.dorse==="tenteli"?0x475569:0xf8fafc),roughness:0.25,metalness:0.2}));if(tirObj.dorse==="tanker")dorse.rotation.x=Math.PI/2;dorse.position.set(0,2.38,-2.5);dorse.castShadow=true;truck.add(dorse);
  const kapiCer=new THREE.Mesh(new THREE.BoxGeometry(2.88,3.66,0.14),koyu);kapiCer.position.set(0,2.38,-7.22);truck.add(kapiCer);
  [-0.55,0.55].forEach(kx=>{const kl=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,3.3),krom);kl.position.set(kx,2.38,-7.3);truck.add(kl);});
  const aTampon=new THREE.Mesh(new THREE.BoxGeometry(2.76,0.28,0.22),koyu);aTampon.position.set(0,0.62,-7.28);truck.add(aTampon);

  const tekerler=[];[4.9,2.8,-0.8,-2.6,-4.6,-6.4].forEach(z=>[-1.36,1.36].forEach(x=>{const tg=new THREE.Group(),l=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.62,0.45,22),new THREE.MeshStandardMaterial({color:0x090d16,roughness:0.85}));l.rotation.z=Math.PI/2;tg.add(l);const j=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.47,16),krom);j.rotation.z=Math.PI/2;tg.add(j);tg.position.set(x,0.62,z);truck.add(tg);tekerler.push(tg);}));

  // Kokpit Ici
  const kokpitG=new THREE.Group();
  const torp=new THREE.Mesh(new THREE.BoxGeometry(2.6,0.65,0.88),koyu);torp.position.set(0,2.18,5.15);kokpitG.add(torp);
  const dir=new THREE.Mesh(new THREE.TorusGeometry(0.26,0.024,14,32),new THREE.MeshStandardMaterial({color:0x090d16}));dir.position.set(0.55,2.44,4.78);dir.rotation.x=-0.38;kokpitG.add(dir);
  truck.add(kokpitG);

  truck.position.x=7.2;scn.add(truck);

  let hiz=0,kokpit=false,ks={},aktif=true,dirAci=0;
  document.getElementById("drvCamBtn").onclick=()=>kokpit=!kokpit;
  const kd=e=>{ks[e.code]=true;if(e.code==="KeyC")kokpit=!kokpit;};const ku=e=>ks[e.code]=false;
  window.addEventListener("keydown",kd);window.addEventListener("keyup",ku);

  window.surusModuKapat=function(){aktif=false;window.removeEventListener("keydown",kd);window.removeEventListener("keyup",ku);ov.remove();};
  function drvLoop(){
    if(!aktif)return;requestAnimationFrame(drvLoop);
    if(ks["KeyW"]||ks["ArrowUp"])hiz=Math.min(hiz+0.03,2.2*tirObj.hiz);
    else if(ks["KeyS"]||ks["ArrowDown"])hiz=Math.max(hiz-0.05,-0.4);
    else hiz*=0.985;
    if((ks["KeyA"]||ks["ArrowLeft"])&&Math.abs(hiz)>0.03){truck.position.x=Math.min(12.2,truck.position.x+0.14);dirAci=Math.min(0.8,dirAci+0.08);}
    else if((ks["KeyD"]||ks["ArrowRight"])&&Math.abs(hiz)>0.03){truck.position.x=Math.max(-12.2,truck.position.x-0.14);dirAci=Math.max(-0.8,dirAci-0.08);}
    else dirAci*=0.85;
    dir.rotation.z=dirAci;
    tekerler.forEach((t,i)=>{t.rotation.x+=hiz*0.28;if(i<4)t.rotation.y=dirAci*0.45;});
    aDiff.offset.y-=hiz*0.07;aNor.offset.y-=hiz*0.07;
    tonEsya.forEach(e=>{e.position.z-=hiz*2.2;if(e.position.z<-80)e.position.z=860;});objs.forEach(o=>{o.position.z-=hiz*2.2;if(o.position.z<-80)o.position.z=880;});
    if(tirObj.hedef&&hiz>0.1)tirObj.ilerleme=Math.min(0.99,tirObj.ilerleme+hiz*0.0004);
document.getElementById("drvHiz").innerText=Math.round(Math.abs(hiz)65)+" km/s";
kokpitG.visible=kokpit;onCam.visible=!kokpit;
if(kokpit){cam.position.set(truck.position.x+0.55,2.78,4.35);cam.lookAt(truck.position.x+0.45+dirAci4,2.35,35);}
else{cam.position.set(truck.position.x-1.6,5.8,-13.2);cam.lookAt(truck.position.x,2.3,18);}
rnd.render(scn,cam);
}drvLoop();
};


