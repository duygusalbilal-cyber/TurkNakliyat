window.kurTycoon3D=function(){
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x1e293b);scene.fog=new THREE.FogExp2(0x1e293b,0.0022);
  const camera=new THREE.PerspectiveCamera(40,innerWidth/innerHeight,0.1,500);
  const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;document.body.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xfef9c3,0x0f172a,1.2));
  const sun=new THREE.DirectionalLight(0xfffbeb,1.35);sun.position.set(45,85,40);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);

  // Dis Bahce Cim & Otoyol
  const cim=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshStandardMaterial({color:0x2d5a3c,roughness:0.9}));cim.rotation.x=-Math.PI/2;cim.position.y=-0.2;cim.receiveShadow=true;scene.add(cim);
  const otoyol=new THREE.Mesh(new THREE.BoxGeometry(320,0.3,12),new THREE.MeshStandardMaterial({color:0x0f172a}));otoyol.position.set(0,-0.05,34);scene.add(otoyol);

  // Kesitli Izometrik 3D Nakliyat Genel Merkez Ofisi (Sol Taraf: Ofis Ici, Sag Taraf: Tir Peronlari)
  const ofisZemin=new THREE.Mesh(new THREE.BoxGeometry(34,0.4,28),new THREE.MeshStandardMaterial({color:0xe2e8f0,roughness:0.5}));ofisZemin.position.set(-14,0.1,0);ofisZemin.receiveShadow=true;scene.add(ofisZemin);
  const duvarMat=new THREE.MeshStandardMaterial({color:0xf8fafc,roughness:0.4});
  const arkaDuvar=new THREE.Mesh(new THREE.BoxGeometry(34,5.5,0.6),duvarMat);arkaDuvar.position.set(-14,2.8,-14);arkaDuvar.castShadow=true;scene.add(arkaDuvar);
  const solDuvar=new THREE.Mesh(new THREE.BoxGeometry(0.6,5.5,28),duvarMat);solDuvar.position.set(-31,2.8,0);solDuvar.castShadow=true;scene.add(solDuvar);
  const araDuvar=new THREE.Mesh(new THREE.BoxGeometry(0.5,4.2,16),new THREE.MeshStandardMaterial({color:0x38bdf8,transparent:true,opacity:0.45}));araDuvar.position.set(-14,2.2,-6);scene.add(araDuvar);

  // Tir Park Sahasi (Sag Taraf)
  const garajZemin=new THREE.Mesh(new THREE.BoxGeometry(34,0.35,28),new THREE.MeshStandardMaterial({color:0x334155,roughness:0.85}));garajZemin.position.set(22,0.08,0);garajZemin.receiveShadow=true;scene.add(garajZemin);
  for(let p=0;p<6;p++){const cz=new THREE.Mesh(new THREE.PlaneGeometry(3.8,8),new THREE.MeshBasicMaterial({color:0xfacc15,transparent:true,opacity:0.35}));cz.rotation.x=-Math.PI/2;cz.position.set(10+p*4.8,0.28,4);scene.add(cz);}

  // Ofis Masalari & Bilgisayarlar
  const masaNoktalar=[[-25,1.2,-8],[-25,1.2,2],[-25,1.2,9],[-18,1.2,-8],[-18,1.2,2],[-8,1.2,-8],[-8,1.2,2],[-8,1.2,9]];
  masaNoktalar.forEach(pt=>{
    const masa=new THREE.Mesh(new THREE.BoxGeometry(3.4,0.2,1.8),new THREE.MeshStandardMaterial({color:0x92400e}));masa.position.set(pt[0],pt[1],pt[2]);masa.castShadow=true;scene.add(masa);
    const pc=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.7,0.12),new THREE.MeshBasicMaterial({color:0x38bdf8}));pc.position.set(pt[0],pt[1]+0.55,pt[2]-0.3);scene.add(pc);
  });

  function etiket(ad,renk,alt){const c=document.createElement("canvas");c.width=250;c.height=54;const x=c.getContext("2d");x.fillStyle="rgba(8,15,28,0.92)";x.beginPath();x.roundRect(8,4,234,46,10);x.fill();x.strokeStyle=renk;x.lineWidth=4;x.stroke();x.font="bold 19px sans-serif";x.textAlign="center";x.fillStyle="#fff";x.fillText(ad,125,25);x.font="bold 14px sans-serif";x.fillStyle="#93c5fd";x.fillText(alt,125,43);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));sp.scale.set(6.4,1.38,1);return sp;}

  const ofisLabel=etiket("🏢 GENEL MERKEZ OFİSİ","#38bdf8","Muhasebe & Sevkiyat");ofisLabel.position.set(-14,6.5,-10);scene.add(ofisLabel);
  const filoLabel=etiket("🚛 FİLO & SEVKİYAT SAHASI","#facc15","81 İl Operasyon");filoLabel.position.set(22,6.5,-10);scene.add(filoLabel);

  const personelG=new THREE.Group(),tirG=new THREE.Group();scene.add(personelG);scene.add(tirG);

    const odalarG=new THREE.Group();scene.add(odalarG);
  window.guncelle3DHarita=function(subeler,filo,personelList,odalar){
    while(odalarG.children.length)odalarG.remove(odalarG.children[0]);
    if(odalar&&odalar.cagri){const z=new THREE.Mesh(new THREE.BoxGeometry(16,0.4,14),new THREE.MeshStandardMaterial({color:0xbae6fd}));z.position.set(-14,0.1,-21);odalarG.add(z);const d=new THREE.Mesh(new THREE.BoxGeometry(16,4.5,0.5),new THREE.MeshStandardMaterial({color:0x0284c7}));d.position.set(-14,2.3,-28);odalarG.add(d);const lb=etiket("📞 ÇAĞRI MERKEZİ","#38bdf8","+%15 Navlun");lb.position.set(-14,5.6,-23);odalarG.add(lb);}
    if(odalar&&odalar.gumruk){const z=new THREE.Mesh(new THREE.BoxGeometry(16,0.4,14),new THREE.MeshStandardMaterial({color:0xfef08a}));z.position.set(2,0.1,-21);odalarG.add(z);const d=new THREE.Mesh(new THREE.BoxGeometry(16,4.5,0.5),new THREE.MeshStandardMaterial({color:0xd97706}));d.position.set(2,2.3,-28);odalarG.add(d);const lb=etiket("🛃 GÜMRÜK ODASI","#facc15","+%22 İhracat");lb.position.set(2,5.6,-23);odalarG.add(lb);}
    if(odalar&&odalar.vip){const z=new THREE.Mesh(new THREE.BoxGeometry(16,0.4,14),new THREE.MeshStandardMaterial({color:0xf5d0fe}));z.position.set(-30,0.1,-21);odalarG.add(z);const d=new THREE.Mesh(new THREE.BoxGeometry(16,4.5,0.5),new THREE.MeshStandardMaterial({color:0x9333ea}));d.position.set(-30,2.3,-28);odalarG.add(d);const lb=etiket("🏆 VIP SALON","#e879f9","+%30 Holding");lb.position.set(-30,5.6,-23);odalarG.add(lb);}
    while(personelG.children.length)personelG.remove(personelG.children[0]);
    (personelList||[]).forEach((p,i)=>{
      const pt=masaNoktalar[i%masaNoktalar.length];
      const pg=new THREE.Group();
      const gov=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.4,1.2,12),new THREE.MeshStandardMaterial({color:p.renk||0x38bdf8}));gov.position.y=0.9;pg.add(gov);
      const kaf=new THREE.Mesh(new THREE.SphereGeometry(0.3,12,12),new THREE.MeshStandardMaterial({color:0xfde68a}));kaf.position.y=1.75;pg.add(kaf);
      const lb=etiket(p.ad,p.renkStr||"#38bdf8",p.gorev);lb.position.y=3.1;pg.add(lb);
      pg.position.set(pt[0],0.3,pt[2]+0.8);personelG.add(pg);
    });

    while(tirG.children.length)tirG.remove(tirG.children[0]);
    filo.forEach((t,idx)=>{
      const tg=new THREE.Group();
      const k=new THREE.Mesh(new THREE.BoxGeometry(1.7,2.1,2.2),new THREE.MeshStandardMaterial({color:t.renk,metalness:0.5}));k.position.set(0,1.25,2.4);k.castShadow=true;tg.add(k);
      const d=new THREE.Mesh(new THREE.BoxGeometry(1.8,2.3,5.2),new THREE.MeshStandardMaterial({color:t.dorse==="konteyner"?0x1d4ed8:0xf8fafc}));d.position.set(0,1.35,-1.4);d.castShadow=true;tg.add(d);
      const px=10+(idx%6)*4.8;
      if(!t.hedef){tg.position.set(px,0.25,4);const b=etiket(t.ad,"#38bdf8","Peronda Hazır");b.position.y=4.2;tg.add(b);}
      else{
        const il2=window.ILLER[t.hedef-1][1];
        if(t.ilerleme<0.15)tg.position.set(px,0.25,10+(t.ilerleme/0.15)*24);
        else if(t.ilerleme>0.85){tg.position.set(px,0.25,34-((t.ilerleme-0.85)/0.15)*24);tg.rotation.y=Math.PI;}
        else{tg.position.set(-75+((t.ilerleme-0.15)/0.7)*150,0.25,34+(idx%2===0?-2:2));tg.rotation.y=Math.PI/2;}
        const b=etiket("🚛 ➔ "+il2,"#10b981","%"+Math.round(t.ilerleme*100)+" • "+t.yuk);b.position.y=4.4;tg.add(b);
      }
      tirG.add(tg);
    });
  };

  let panX=2,panZ=2,camDist=46,camAci=0.58,drag=false,px=0,py=0;
  renderer.domElement.onmousedown=e=>{drag=true;px=e.clientX;py=e.clientY;};window.onmouseup=()=>drag=false;
  window.onmousemove=e=>{if(!drag)return;if(e.buttons===2)camAci-=(e.clientX-px)*0.008;else{panX=Math.max(-30,Math.min(35,panX-(e.clientX-px)*0.06));panZ=Math.max(-20,Math.min(30,panZ-(e.clientY-py)*0.06));}px=e.clientX;py=e.clientY;};
  renderer.domElement.oncontextmenu=e=>e.preventDefault();
  renderer.domElement.onwheel=e=>{camDist=Math.max(22,Math.min(80,camDist+e.deltaY*0.03));};
  function anim(){requestAnimationFrame(anim);camera.position.set(panX+Math.sin(camAci)*camDist,camDist*0.76,panZ+Math.cos(camAci)*camDist);camera.lookAt(panX,0,panZ);renderer.render(scene,camera);}anim();
};

