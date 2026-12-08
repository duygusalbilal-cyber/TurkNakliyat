window.guncelleEtsFizikVeKamera=function(p){
  const {tir,dorseGroup,tekerler,kokpitGroup,cam,camera,kamMod,hiz,direksiyon,frenBasili,yolMesafe}=p;
  const n0=window.yolNoktaAl(yolMesafe+4),n1=window.yolNoktaAl(yolMesafe+16);
  const ofsetX=tir.position.x-n0.x;
  tir.position.y=n0.y+0.25+Math.sin(yolMesafe*0.5)*Math.min(0.05,Math.abs(hiz)*0.03);
  tir.rotation.set(n0.pitch+(frenBasili&&hiz>0.08?0.03:-Math.min(0.02,hiz*0.012)),n0.yaw+direksiyon*0.09,-direksiyon*Math.min(0.06,Math.abs(hiz)*0.04));
  if(dorseGroup)dorseGroup.rotation.y=-direksiyon*0.07;
  tekerler.forEach((t,i)=>{t.rotation.x+=hiz*0.28;if(i<4)t.rotation.y=direksiyon*0.48;});
  kokpitGroup.visible=(kamMod===1);if(cam)cam.visible=(kamMod!==1);
  const nArka=window.yolNoktaAl(yolMesafe-10);
  if(kamMod===1){camera.position.set(n0.x+ofsetX+0.5,tir.position.y+2.75,4.2);camera.lookAt(n1.x+ofsetX+direksiyon*5,n1.y+2.3,16);}
  else if(kamMod===2){camera.position.set(n0.x+ofsetX-4.5,tir.position.y+3.5,8.5);camera.lookAt(n0.x+ofsetX,tir.position.y+2,-2);}
  else if(kamMod===3){camera.position.set(n0.x+ofsetX+11,tir.position.y+8,-9);camera.lookAt(n0.x+ofsetX,tir.position.y+2,4);}
  else{camera.position.set(nArka.x+ofsetX-direksiyon*2,nArka.y+5.8,-10);camera.lookAt(n1.x+ofsetX,n1.y+2.2,16);}
};
