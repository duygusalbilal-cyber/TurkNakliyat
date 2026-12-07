// ETS Tarzi Detayli Cekici, Dorse, Direksiyon Tekerlek Acisi ve Dinamik Kamera
window.guncelleEtsFizikVeKamera = function(params) {
  const { tir, dorseGroup, tekerler, kokpitGroup, cam, camera, kamMod, hiz, direksiyon, frenBasili, dt, yolMesafe } = params;
  const zArac = 4.0;
  const yolX = window.yolEgriX(yolMesafe + zArac);
  const yolY = window.yolEgimY(yolMesafe + zArac);
  const ilerideX = window.yolEgriX(yolMesafe + zArac + 12);
  const ilerideY = window.yolEgimY(yolMesafe + zArac + 12);

  // Yol egimine ve viraja gore tirin gercekci konum ve egim acisi
  const egimPitch = -Math.atan2(ilerideY - yolY, 12);
  const virajYaw = Math.atan2(ilerideX - yolX, 12);

  tir.position.y = yolY + 0.2 + Math.sin(yolMesafe * 0.6) * Math.min(0.05, Math.abs(hiz) * 0.03);
  tir.rotation.x = egimPitch + (frenBasili && hiz > 0.1 ? 0.028 : -Math.min(0.02, hiz * 0.012));
  tir.rotation.y = virajYaw * 0.65 + direksiyon * 0.09;
  // Virajda govde yatmasi (Body Roll)
  tir.rotation.z = -direksiyon * Math.min(0.065, Math.abs(hiz) * 0.04);

  // Dorse mafsal donusu (viraja girince dorse arkadan kirilir)
  if (dorseGroup) dorseGroup.rotation.y = -direksiyon * 0.06;

  // On tekerleklerin direksiyona gore saga-sola donmesi ve tum tekerlerin yuvarlanmasi
  tekerler.forEach((t, idx) => {
    t.rotation.x += hiz * 0.28;
    if (idx < 4) t.rotation.y = direksiyon * 0.48;
  });

  // Hiz ve viraja duyarli yumusak takip kamerasi (Kilitli odun gibi durmaz)
  kokpitGroup.visible = (kamMod === 1);
  if (cam) cam.visible = (kamMod !== 1);

  const dunyaX = tir.position.x + yolX;
  if (kamMod === 1) {
    camera.position.lerp(new THREE.Vector3(dunyaX + 0.55, tir.position.y + 2.75, 4.3), 0.35);
    camera.lookAt(dunyaX + 0.4 + direksiyon * 4 + (ilerideX - yolX) * 0.8, tir.position.y + 2.35 + (ilerideY - yolY) * 1.4, 28);
  } else if (kamMod === 2) {
    camera.position.lerp(new THREE.Vector3(dunyaX - 4.5, tir.position.y + 3.6, 8.2), 0.14);
    camera.lookAt(dunyaX, tir.position.y + 2.0, -2.5);
  } else if (kamMod === 3) {
    camera.position.lerp(new THREE.Vector3(dunyaX + 11.5, tir.position.y + 8.8, -9.5), 0.12);
    camera.lookAt(dunyaX, tir.position.y + 2.2, 5.0);
  } else {
    const hizUzaklik = -13.2 - Math.abs(hiz) * 1.35;
    const hedefCamX = dunyaX - direksiyon * 2.2 - (ilerideX - yolX) * 0.25;
    const hedefCamY = tir.position.y + 6.4 - egimPitch * 8;
    camera.position.lerp(new THREE.Vector3(hedefCamX, hedefCamY, hizUzaklik), 0.14);
    camera.lookAt(dunyaX + (ilerideX - yolX) * 0.65, tir.position.y + 2.3 + (ilerideY - yolY) * 0.8, 18);
  }
};
