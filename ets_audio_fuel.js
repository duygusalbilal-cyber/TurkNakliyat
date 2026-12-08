window.etsSes={ac:null,osc:null,gain:null,sonVites:0,aktif:false};
window.baslatMotorSesi=function(){
  if(window.etsSes.aktif)return;
  try{
    const ac=new(window.AudioContext||window.webkitAudioContext)();
    const osc=ac.createOscillator(),filt=ac.createBiquadFilter(),gain=ac.createGain();
    osc.type="sawtooth";osc.frequency.value=38;
    filt.type="lowpass";filt.frequency.value=140;
    gain.gain.value=0.055;
    osc.connect(filt);filt.connect(gain);gain.connect(ac.destination);osc.start();
    window.etsSes={ac,osc,gain,sonVites:0,aktif:true};
  }catch(e){}
};
window.vitesSesiCal=function(){
  if(!window.etsSes.aktif)return;
  try{
    const ac=window.etsSes.ac,buf=ac.createBuffer(1,ac.sampleRate*0.18,ac.sampleRate),data=buf.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.exp(-i/(ac.sampleRate*0.05));
    const src=ac.createBufferSource(),g=ac.createGain();src.buffer=buf;g.gain.value=0.07;
    src.connect(g);g.connect(ac.destination);src.start();
  }catch(e){}
};
window.guncelleMotorSesi=function(kmh,vites,gaz){
  if(!window.etsSes.aktif)return;
  const vNum=parseInt(vites)||0;
  if(vNum!==window.etsSes.sonVites&&vNum>0){window.etsSes.sonVites=vNum;window.vitesSesiCal();}
  const devirOran=(kmh%12)/12;
  window.etsSes.osc.frequency.setTargetAtTime(34+devirOran*36+(gaz?8:0),window.etsSes.ac.currentTime,0.06);
  window.etsSes.gain.gain.setTargetAtTime(gaz?0.075:0.04,window.etsSes.ac.currentTime,0.08);
};
window.kurTesisler=function(scene){
  const tesisler=[];
  [180,560].forEach(z=>{
    const g=new THREE.Group();
    const kanopi=new THREE.Mesh(new THREE.BoxGeometry(12,1,16),new THREE.MeshStandardMaterial({color:0xdc2626,metalness:0.5}));kanopi.position.set(21,6.2,0);g.add(kanopi);
    [16,26].forEach(x=>{const d=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,6.2),new THREE.MeshStandardMaterial({color:0xf8fafc}));d.position.set(x,3.1,0);g.add(d);});
    const pompa=new THREE.Mesh(new THREE.BoxGeometry(1.2,2.2,1),new THREE.MeshStandardMaterial({color:0xfacc15}));pompa.position.set(19,1.1,0);g.add(pompa);
    const bolge=new THREE.Mesh(new THREE.PlaneGeometry(8,14),new THREE.MeshBasicMaterial({color:0x10b981,transparent:true,opacity:0.35}));bolge.rotation.x=-Math.PI/2;bolge.position.set(14.5,0.28,0);g.add(bolge);
    g.position.z=z;scene.add(g);tesisler.push(g);
  });
  return tesisler;
};
