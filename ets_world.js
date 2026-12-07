// 1. ADIM: Gercek THREE.CatmullRomCurve3 3D Otoyol Egrisi, PBR Dokular ve Mimari Cevre
window.kurCatmullOtoyol = function() {
  const noktalar = [];
  for (let i = 0; i <= 40; i++) {
    const z = i * 25;
    const x = Math.sin(i * 0.38) * 52 + Math.cos(i * 0.17) * 34;
    const y = Math.sin(i * 0.31) * 9.5 + Math.cos(i * 0.14) * 5.0;
    noktalar.push(new THREE.Vector3(x, y, z));
  }
  window.otoyolCurve = new THREE.CatmullRomCurve3(noktalar, false, "catmullrom", 0.5);
};
window.kurCatmullOtoyol();

window.yolNoktaAl = function(mesafe) {
  const toplamUzunluk = 1000;
  const donguZ = ((mesafe % toplamUzunluk) + toplamUzunluk) % toplamUzunluk;
  const t = donguZ / toplamUzunluk;
  const pt = window.otoyolCurve.getPointAt(t);
  const tan = window.otoyolCurve.getTangentAt(t);
  return { x: pt.x, y: pt.y, tan: tan };
};

window.olusturPbrMateryaller = function(renderer) {
  // PMREMGenerator IBL Ortam Yansima Haritasi
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScn = new THREE.Scene();
  envScn.background = new THREE.Color(0x93c5fd);
  const gLight = new THREE.Mesh(new THREE.SphereGeometry(25), new THREE.MeshBasicMaterial({color: 0xffffff}));
  gLight.position.set(60, 100, 80); envScn.add(gLight);
  const gYer = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), new THREE.MeshBasicMaterial({color: 0x1e293b}));
  gYer.rotation.x = -Math.PI / 2; gYer.position.y = -15; envScn.add(gYer);
  const envTex = pmrem.fromScene(envScn).texture;

  // Asfalt PBR: Renk (map) + Kabarti (bumpMap) + Yansima/Islaklik Haritasi (roughnessMap)
  const cDiff = document.createElement("canvas"); cDiff.width = 512; cDiff.height = 512;
  const ctxD = cDiff.getContext("2d");
  const cRough = document.createElement("canvas"); cRough.width = 512; cRough.height = 512;
  const ctxR = cRough.getContext("2d");

  ctxD.fillStyle = "#1a1f28"; ctxD.fillRect(0, 0, 512, 512);
  ctxR.fillStyle = "#d0d0d0"; ctxR.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 20000; i++) {
    const rx = Math.random() * 512, ry = Math.random() * 512;
    ctxD.fillStyle = Math.random() > 0.5 ? "#0f131a" : "#293140"; ctxD.fillRect(rx, ry, 2, 2);
    ctxR.fillStyle = Math.random() > 0.5 ? "#b0b0b0" : "#efefef"; ctxR.fillRect(rx, ry, 2, 2);
  }
  [115, 165, 345, 395].forEach(lx => {
    const g = ctxD.createLinearGradient(lx - 18, 0, lx + 18, 0);
    g.addColorStop(0, "rgba(5,8,12,0)"); g.addColorStop(0.5, "rgba(5,8,12,0.45)"); g.addColorStop(1, "rgba(5,8,12,0)");
    ctxD.fillStyle = g; ctxD.fillRect(lx - 18, 0, 36, 512);
    ctxR.fillStyle = "rgba(90,90,90,0.4)"; ctxR.fillRect(lx - 14, 0, 28, 512);
  });
  ctxD.strokeStyle = "rgba(8,10,14,0.7)"; ctxD.lineWidth = 1.4;
  for (let k = 0; k < 16; k++) {
    ctxD.beginPath(); let cx = Math.random() * 512, cy = Math.random() * 512; ctxD.moveTo(cx, cy);
    for (let s = 0; s < 5; s++) { cx += (Math.random() - 0.5) * 32; cy += 20; ctxD.lineTo(cx, cy); }
    ctxD.stroke();
  }
  const mapTex = new THREE.CanvasTexture(cDiff); mapTex.wrapS = mapTex.wrapT = THREE.RepeatWrapping; mapTex.anisotropy = 8;
  const roughTex = new THREE.CanvasTexture(cRough); roughTex.wrapS = roughTex.wrapT = THREE.RepeatWrapping;

  const asfaltMat = new THREE.MeshStandardMaterial({
    map: mapTex, bumpMap: mapTex, bumpScale: 0.15, roughnessMap: roughTex, roughness: 0.85, metalness: 0.16
  });

  // Gercekci Cam & Cephe Dokulu Mimari Bina Materyali
  const bCan = document.createElement("canvas"); bCan.width = 256; bCan.height = 512;
  const bCtx = bCan.getContext("2d");
  bCtx.fillStyle = "#334155"; bCtx.fillRect(0, 0, 256, 512);
  for (let y = 16; y < 490; y += 34) {
    bCtx.fillStyle = "#1e293b"; bCtx.fillRect(0, y - 5, 256, 5);
    for (let x = 16; x < 230; x += 44) {
      bCtx.fillStyle = Math.random() > 0.35 ? "#bae6fd" : "#0f172a";
      bCtx.fillRect(x, y, 28, 22);
      bCtx.strokeStyle = "#64748b"; bCtx.lineWidth = 2; bCtx.strokeRect(x, y, 28, 22);
    }
  }
  const binaTex = new THREE.CanvasTexture(bCan);
  return { asfaltMat, binaTex, envTex };
};

window.kurEtsSahnesi = function(scene, renderer, cimenTex) {
  const { asfaltMat, binaTex, envTex } = window.olusturPbrMateryaller(renderer);
  scene.environment = envTex;

  const yolGrup = new THREE.Group();
  const segSayi = 200, segBoy = 5.0;
  const seritMat = new THREE.MeshBasicMaterial({color: 0xf8fafc});
  const emniyetMat = new THREE.MeshBasicMaterial({color: 0xf59e0b});
  const betonMat = new THREE.MeshStandardMaterial({color: 0x64748b, roughness: 0.85, metalness: 0.15});
  const celikMat = new THREE.MeshStandardMaterial({color: 0x94a3b8, metalness: 0.85, roughness: 0.22});
  const refMat = new THREE.MeshBasicMaterial({color: 0xff3d00});
  const direkMat = new THREE.MeshStandardMaterial({color: 0x334155, metalness: 0.8});
  const ampulMat = new THREE.MeshBasicMaterial({color: 0xfef08a});

  const segmentler = [];
  for (let i = 0; i < segSayi; i++) {
    const sg = new THREE.Group();
    const zLokal = (i - 20) * segBoy;

    // 4 Seritli PBR Asfalt & Vadi/Tepecik Arazi Tabani
    const zemin = new THREE.Mesh(new THREE.BoxGeometry(31, 0.5, segBoy + 0.45), asfaltMat);
    zemin.receiveShadow = true; sg.add(zemin);
    const vadi = new THREE.Mesh(new THREE.BoxGeometry(340, 24, segBoy + 0.6), new THREE.MeshStandardMaterial({map: cimenTex, color: 0x2d4a2b, roughness: 0.95}));
    vadi.position.y = -12.2; vadi.receiveShadow = true; sg.add(vadi);

    // Yan Tepecikler & Arazi Yukseltileri
    if (i % 12 === 0) {
      [-1, 1].forEach(yon => {
        const tepe = new THREE.Mesh(new THREE.ConeGeometry(28 + (i%15), 18 + (i%14), 7), new THREE.MeshStandardMaterial({map: cimenTex, color: 0x365314, roughness: 0.95}));
        tepe.position.set(yon * 58, 6, 0); sg.add(tepe);
      });
    }

    // Orta Refuj, Celik Bariyerler ve Reflektor Direkleri
    const refuj = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.1, segBoy + 0.3), betonMat);
    refuj.position.y = 0.65; refuj.castShadow = true; sg.add(refuj);
    [-14.8, 14.8].forEach(bx => {
      const yanBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.82, segBoy + 0.3), celikMat);
      yanBar.position.set(bx, 0.58, 0); yanBar.castShadow = true; sg.add(yanBar);
      if (i % 3 === 0) {
        const ref = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.28), refMat);
        ref.position.set(bx > 0 ? bx - 0.22 : bx + 0.22, 0.76, 0); sg.add(ref);
      }
    });

    // Emniyet Seridi & Kesikli Serit Cizgileri
    [-13.6, 13.6].forEach(ex => {
      const em = new THREE.Mesh(new THREE.PlaneGeometry(0.28, segBoy), emniyetMat);
      em.rotation.x = -Math.PI/2; em.position.set(ex, 0.27, 0); sg.add(em);
    });
    if (i % 4 < 2) {
      [-7.2, 7.2].forEach(sx => {
        const cizgi = new THREE.Mesh(new THREE.PlaneGeometry(0.32, segBoy * 0.9), seritMat);
        cizgi.rotation.x = -Math.PI/2; cizgi.position.set(sx, 0.27, 0); sg.add(cizgi);
      });
    }

    // Aydinlatma Direkleri
    if (i % 9 === 0) {
      [-15.4, 15.4].forEach(dx => {
        const d = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.22, 11), direkMat);
        d.position.set(dx, 5.5, 0); d.castShadow = true; sg.add(d);
        const kol = new THREE.Mesh(new THREE.BoxGeometry(dx > 0 ? -2.4 : 2.4, 0.15, 0.15), direkMat);
        kol.position.set(dx + (dx > 0 ? -1.1 : 1.1), 10.8, 0); sg.add(kol);
        const lamba = new THREE.Mesh(new THREE.SphereGeometry(0.28), ampulMat);
        lamba.position.set(dx + (dx > 0 ? -2.2 : 2.2), 10.65, 0); sg.add(lamba);
      });
    }

    // Govdeli & Dallari Ayri Agac ve Cali Kumeleri
    if (i % 4 === 0) {
      [-1, 1].forEach(yon => {
        const ag = new THREE.Group();
        const gov = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.42, 3.8), new THREE.MeshStandardMaterial({color:0x3e2723, roughness:0.9}));
        gov.position.y = 1.9; ag.add(gov);
        [4.0, 5.8, 7.5].forEach((ky, idx) => {
          const kat = new THREE.Mesh(new THREE.ConeGeometry(3.0 - idx * 0.65, 3.2, 9), new THREE.MeshStandardMaterial({color: idx%2===0?0x14532d:0x166534, roughness:0.85}));
          kat.position.y = ky; kat.castShadow = true; ag.add(kat);
        });
        const cali = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4, 1), new THREE.MeshStandardMaterial({color:0x3f6212, roughness:0.9}));
        cali.position.set(yon * -2.2, 0.8, 1.5); ag.add(cali);
        ag.position.set(yon * (20 + (i % 5) * 4.5), -0.2, 0); sg.add(ag);
      });
    }

    // Farkli Yukseklik ve Genislikte Mimari Sehir Binalari & Ust Gecit Viyadukleri
    if (i % 24 === 0) {
      [-1, 1].forEach(yon => {
        const bh = 20 + ((i * 13) % 46), bw = 14 + (i % 8);
        const bg = new THREE.Group();
        const ana = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 15), new THREE.MeshStandardMaterial({map:binaTex, color: i%48===0?0xe2e8f0:0xcbd5e1, roughness:0.4, metalness:0.25}));
        ana.position.y = bh/2 - 1; ana.castShadow = true; bg.add(ana);
        const catiKule = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.6, 4.5, 9), new THREE.MeshStandardMaterial({map:binaTex, color:0x94a3b8, roughness:0.35}));
        catiKule.position.y = bh + 1.2; bg.add(catiKule);
        bg.position.set(yon * (42 + (i % 4) * 7), 0, 0); sg.add(bg);
      });
    }
    if (i === 70 || i === 145) {
      const viyaduk = new THREE.Mesh(new THREE.BoxGeometry(92, 2.4, 7.5), betonMat);
      viyaduk.position.set(0, 12.8, 0); viyaduk.castShadow = true; sg.add(viyaduk);
      [-17.5, 17.5].forEach(vx => {
        const ayak = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 13.5), betonMat);
        ayak.position.set(vx, 6.4, 0); sg.add(ayak);
      });
    }

    sg.userData = { zOffset: zLokal };
    yolGrup.add(sg); segmentler.push(sg);
  }
  scene.add(yolGrup);
  window.asfaltMatRef = asfaltMat;
  return segmentler;
};
