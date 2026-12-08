window.yolNoktaAl=function(z){
  const x=Math.sin(z*0.004)*38+Math.cos(z*0.0018)*22;
  const y=Math.sin(z*0.003)*5.5;
  const dx=Math.cos(z*0.004)*38*0.004-Math.sin(z*0.0018)*22*0.0018;
  const dy=Math.cos(z*0.003)*5.5*0.003;
  return {x,y,yaw:Math.atan2(dx,1),pitch:-Math.atan2(dy,1)};
};
window.kurEtsSahnesi=function(scene,renderer,cimenTex){
  const pmrem=new THREE.PMREMGenerator(renderer),es=new THREE.Scene();es.background=new THREE.Color(0x93c5fd);scene.environment=pmrem.fromScene(es).texture;
  const aCan=document.createElement("canvas");aCan.width=256;aCan.height=256;const ctx=aCan.getContext("2d");
  ctx.fillStyle="#1e2430";ctx.fillRect(0,0,256,256);for(let i=0;i<6000;i++){ctx.fillStyle=Math.random()>0.5?"#12161f":"#2c3444";ctx.fillRect(Math.random()*256,Math.random()*256,2,2);}
  const aTex=new THREE.CanvasTexture(aCan);aTex.wrapS=aTex.wrapT=THREE.RepeatWrapping;
  const asfaltMat=new THREE.MeshStandardMaterial({map:aTex,bumpMap:aTex,bumpScale:0.12,roughness:0.78,metalness:0.15});
  window.asfaltMatRef=asfaltMat;
  const bCan=document.createElement("canvas");bCan.width=128;bCan.height=256;const bCtx=bCan.getContext("2d");bCtx.fillStyle="#334155";bCtx.fillRect(0,0,128,256);for(let y=12;y<240;y+=24)for(let x=12;x<110;x+=28){bCtx.fillStyle=Math.random()>0.35?"#bae6fd":"#0f172a";bCtx.fillRect(x,y,18,14);}
  const binaMat=new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(bCan),roughness:0.45});
  const celikMat=new THREE.MeshStandardMaterial({color:0x94a3b8,metalness:0.8,roughness:0.25}),seritMat=new THREE.MeshBasicMaterial({color:0xf8fafc}),emMat=new THREE.MeshBasicMaterial({color:0xf59e0b}),cimenMat=new THREE.MeshStandardMaterial({map:cimenTex,color:0x2d4a2b,roughness:0.95});
  const segs=[];
  for(let i=0;i<160;i++){
    const sg=new THREE.Group();
    const yol=new THREE.Mesh(new THREE.BoxGeometry(30,0.4,5.4),asfaltMat);yol.receiveShadow=true;sg.add(yol);
    const yanZemin=new THREE.Mesh(new THREE.PlaneGeometry(240,5.6),cimenMat);yanZemin.rotation.x=-Math.PI/2;yanZemin.position.y=-0.22;sg.add(yanZemin);
    const ref=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.9,5.4),celikMat);ref.position.y=0.55;sg.add(ref);
    [-14.6,14.6].forEach(bx=>{const b=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.8,5.4),celikMat);b.position.set(bx,0.5,0);sg.add(b);});
    [-13.5,13.5].forEach(ex=>{const e=new THREE.Mesh(new THREE.PlaneGeometry(0.25,5.4),emMat);e.rotation.x=-Math.PI/2;e.position.set(ex,0.22,0);sg.add(e);});
    if(i%4<2)[-7.2,7.2].forEach(sx=>{const c=new THREE.Mesh(new THREE.PlaneGeometry(0.3,4.8),seritMat);c.rotation.x=-Math.PI/2;c.position.set(sx,0.22,0);sg.add(c);});
    if(i%8===0)[-1,1].forEach(y=>{const ag=new THREE.Group(),g=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.35,3),new THREE.MeshStandardMaterial({color:0x4a3525}));g.position.y=1.5;ag.add(g);const t=new THREE.Mesh(new THREE.ConeGeometry(2.6,6.5,8),new THREE.MeshStandardMaterial({color:0x14532d}));t.position.y=4.8;ag.add(t);ag.position.set(y*(24+(i%3)*5),0,0);sg.add(ag);});
    if(i%24===0)[-1,1].forEach(y=>{const bh=22+(i%35),b=new THREE.Mesh(new THREE.BoxGeometry(15,bh,15),binaMat);b.position.set(y*52,bh/2,0);sg.add(b);});
    if(i===80){const v=new THREE.Mesh(new THREE.BoxGeometry(70,2,6),celikMat);v.position.set(0,12,0);sg.add(v);}
    sg.userData={idx:i};scene.add(sg);segs.push(sg);
  }
  return segs;
};
