window.detaylandirTir = function(tir, dorseGroup, kupaMat) {
  if (tir.userData.detayli) return;
  tir.userData.detayli = true;

  // Dorse arka kapi cercevesi, kilit kollari, sogutucu unite, arka tampon, pacaliklar ve plaka
  const kapiCerceve = new THREE.Mesh(new THREE.BoxGeometry(2.88, 3.68, 0.14), new THREE.MeshStandardMaterial({color:0x334155, metalness:0.75, roughness:0.3}));
  kapiCerceve.position.set(0, 2.35, -7.22); dorseGroup.add(kapiCerceve);
  [-0.55, 0.55].forEach(kx => {
    const kilitKol = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.4), new THREE.MeshStandardMaterial({color:0xe2e8f0, metalness:0.95, roughness:0.1}));
    kilitKol.position.set(kx, 2.35, -7.3); dorseGroup.add(kilitKol);
  });
  // Dorse on ust sogutucu (Thermo King) unitesi
  const sogutucu = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.1, 0.65), new THREE.MeshStandardMaterial({color:0xe2e8f0, metalness:0.5, roughness:0.3}));
  sogutucu.position.set(0, 3.65, 2.35); dorseGroup.add(sogutucu);
  // Yan bisiklet korkuluklari ve arka celik tampon + pacaliklar
  [-1.38, 1.38].forEach(sx => {
    const korkuluk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.35, 5.2), new THREE.MeshStandardMaterial({color:0x94a3b8, metalness:0.8}));
    korkuluk.position.set(sx, 0.72, -3.2); dorseGroup.add(korkuluk);
    const pacalik = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.55, 0.06), new THREE.MeshStandardMaterial({color:0x090d16, roughness:0.9}));
    pacalik.position.set(sx * 0.78, 0.45, -7.25); dorseGroup.add(pacalik);
  });
  const arkaTampon = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.28, 0.22), new THREE.MeshStandardMaterial({color:0x1e293b, metalness:0.7}));
  arkaTampon.position.set(0, 0.62, -7.28); dorseGroup.add(arkaTampon);
  // Cekici-Dorse Mafsal Tablasi (Fifth Wheel)
  const mafsal = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.25, 16), new THREE.MeshStandardMaterial({color:0x0f172a, metalness:0.8}));
  mafsal.position.set(0, 1.05, 1.6); tir.add(mafsal);
};

window.guncelleEtsFizikVeKamera = function(params) {
  const { tir, dorseGroup, tekerler, kokpitGroup, cam, camera, kamMod, hiz, direksiyon, frenBasili, yolMesafe, kupaMat } = params;
  window.detaylandirTir(tir, dorseGroup, kupaMat);

  const zArac = 4.0;
  const yolX = window.yolEgriX(yolMesafe + zArac);
  const yolY = window.yolEgimY(yolMesafe + zArac);
  const ilerideX = window.yolEgriX(yolMesafe + zArac + 14);
  const ilerideY = window.yolEgimY(yolMesafe + zArac + 14);

  const egimPitch = -Math.atan2(ilerideY - yolY, 14);
  const virajYaw = Math.atan2(ilerideX - yolX, 14);

  // Agir vasita suspansiyon esnemesi, fren dalmasi ve viraj yatmasi
  const suspansiyon = Math.sin(yolMesafe * 0.55) * Math.min(0.06, Math.abs(hiz) * 0.035);
  tir.position.y = yolY + 0.26 + suspansiyon;
  tir.rotation.x = egimPitch + (frenBasili && hiz > 0.08 ? 0.034 : -Math.min(0.024, hiz * 0.015));
  tir.rotation.y = virajYaw * 0.68 + direksiyon * 0.095;
  tir.rotation.z = -direksiyon * Math.min(0.072, Math.abs(hiz) * 0.045);

  // Dorse mafsal kirilmasi ve hafif salinim
  if (dorseGroup) {
    dorseGroup.rotation.y = -direksiyon * 0.075;
    dorseGroup.rotation.z = -direksiyon * 0.025;
  }

  tekerler.forEach((t, idx) => {
    t.rotation.x += hiz * 0.28;
    if (idx < 4) t.rotation.y = direksiyon * 0.5;
  });

  kokpitGroup.visible = (kamMod === 1);
  if (cam) cam.visible = (kamMod !== 1);

  const dunyaX = tir.position.x + yolX;
  if (kamMod === 1) {
    camera.position.lerp(new THREE.Vector3(dunyaX + 0.55, tir.position.y + 2.76, 4.3), 0.35);
    camera.lookAt(dunyaX + 0.4 + direksiyon * 4.5 + (ilerideX - yolX) * 0.85, tir.position.y + 2.35 + (ilerideY - yolY) * 1.4, 28);
  } else if (kamMod === 2) {
    camera.position.lerp(new THREE.Vector3(dunyaX - 4.8, tir.position.y + 3.5, 8.5), 0.14);
    camera.lookAt(dunyaX, tir.position.y + 2.0, -2.5);
  } else if (kamMod === 3) {
    camera.position.lerp(new THREE.Vector3(dunyaX + 12.0, tir.position.y + 8.5, -10.0), 0.12);
    camera.lookAt(dunyaX, tir.position.y + 2.2, 5.0);
  } else {
    const hizUzaklik = -13.0 - Math.abs(hiz) * 1.5;
    const hedefCamX = dunyaX - direksiyon * 2.5 - (ilerideX - yolX) * 0.28;
    const hedefCamY = tir.position.y + 6.1 - egimPitch * 8.5;
    camera.position.lerp(new THREE.Vector3(hedefCamX, hedefCamY, hizUzaklik), 0.13);
    camera.lookAt(dunyaX + (ilerideX - yolX) * 0.7, tir.position.y + 2.35 + (ilerideY - yolY) * 0.85, 19);
  }
};
