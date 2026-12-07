window.yolEgriX = function(z) { return Math.sin(z * 0.0042) * 46 + Math.cos(z * 0.0018) * 28; };
window.yolEgimY = function(z) { return Math.sin(z * 0.0035) * 8.5 + Math.cos(z * 0.0016) * 4.5; };

window.olusturGtaAsfalt = function() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#181d26"; ctx.fillRect(0, 0, 512, 512);
  // Grenli agrega dokusu
  for (let i = 0; i < 18000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "#0e1218" : "#28303e";
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  // Seritlerde lastik izleri (Tire tracks)
  [115, 165, 345, 395].forEach(lx => {
    const g = ctx.createLinearGradient(lx - 18, 0, lx + 18, 0);
    g.addColorStop(0, "rgba(5,8,12,0)"); g.addColorStop(0.5, "rgba(5,8,12,0.42)"); g.addColorStop(1, "rgba(5,8,12,0)");
    ctx.fillStyle = g; ctx.fillRect(lx - 18, 0, 36, 512);
  });
  // Ince asfalt catlaklari
  ctx.strokeStyle = "rgba(8,10,15,0.65)"; ctx.lineWidth = 1.5;
  for (let k = 0; k < 14; k++) {
    ctx.beginPath(); let cx = Math.random() * 512, cy = Math.random() * 512; ctx.moveTo(cx, cy);
    for (let s = 0; s < 5; s++) { cx += (Math.random() - 0.5) * 35; cy += 18; ctx.lineTo(cx, cy); }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 8;
  return new THREE.MeshStandardMaterial({ map: tex, bumpMap: tex, bumpScale: 0.14, roughness: 0.72, metalness: 0.18 });
};

window.kurEtsSahnesi = function(scene, _eskiMat, cimenTex, binaTex, mermerTex) {
  const asfaltMat = window.olusturGtaAsfalt();
  const yolGrup = new THREE.Group();
  const segSayi = 180, segBoy = 5.0;
  const seritMat = new THREE.MeshBasicMaterial({color: 0xf8fafc});
  const emniyetMat = new THREE.MeshBasicMaterial({color: 0xf59e0b});
  const betonMat = new THREE.MeshStandardMaterial({color: 0x64748b, roughness: 0.85, metalness: 0.15});
  const celikMat = new THREE.MeshStandardMaterial({color: 0x94a3b8, metalness: 0.82, roughness: 0.25});
  const refMat = new THREE.MeshBasicMaterial({color: 0xff3d00});
  const direkMat = new THREE.MeshStandardMaterial({color: 0x334155, metalness: 0.8});
  const ampulMat = new THREE.MeshBasicMaterial({color: 0xfef08a});

  const segmentler = [];
  for (let i = 0; i < segSayi; i++) {
    const sg = new THREE.Group();
    const zLokal = (i - 20) * segBoy;

    // 4 Seritli PBR Asfalt & Genis Arazi Etegi (Yol havada asili kalmaz)
    const zemin = new THREE.Mesh(new THREE.BoxGeometry(31, 0.5, segBoy + 0.4), asfaltMat);
    zemin.receiveShadow = true; sg.add(zemin);
    const araziEtek = new THREE.Mesh(new THREE.BoxGeometry(260, 18, segBoy + 0.5), new THREE.MeshStandardMaterial({map: cimenTex, color: 0x2d4a2b, roughness: 0.95}));
    araziEtek.position.y = -9.2; araziEtek.receiveShadow = true; sg.add(araziEtek);

    // New Jersey Beton Orta Refuj + Ust Celik Bariyer + Reflektorler
    const refuj = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.1, segBoy + 0.25), betonMat);
    refuj.position.y = 0.65; refuj.castShadow = true; sg.add(refuj);
    [-14.8, 14.8].forEach(bx => {
      const yanBar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.82, segBoy + 0.25), celikMat);
      yanBar.position.set(bx, 0.58, 0); yanBar.castShadow = true; sg.add(yanBar);
      if (i % 3 === 0) {
        const ref = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.28), refMat);
        ref.position.set(bx > 0 ? bx - 0.2 : bx + 0.2, 0.74, 0); sg.add(ref);
      }
    });

    // Emniyet Seridi ve Kesikli Serit Cizgileri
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

    // Cift Kollu Otoyol Aydinlatma Direkleri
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

    // Cok Katmanli Doga: Cam Agaclari, Genis Yaprakli Agaclar ve Cali Kumeleri
    if (i % 4 === 0) {
      [-1, 1].forEach(yon => {
        const ag = new THREE.Group();
        const gov = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.42, 3.6), new THREE.MeshStandardMaterial({color:0x3e2723, roughness:0.9}));
        gov.position.y = 1.8; ag.add(gov);
        if ((i + yon) % 2 === 0) {
          [4.2, 6.2, 8.0].forEach((ky, idx) => {
            const kat = new THREE.Mesh(new THREE.ConeGeometry(3.1 - idx * 0.65, 3.4, 9), new THREE.MeshStandardMaterial({color:0x14532d, roughness:0.85}));
            kat.position.y = ky; kat.castShadow = true; ag.add(kat);
          });
        } else {
          const tac = new THREE.Mesh(new THREE.DodecahedronGeometry(3.2, 1), new THREE.MeshStandardMaterial({color:0x2d5a27, roughness:0.8}));
          tac.position.y = 5.4; tac.castShadow = true; ag.add(tac);
        }
        ag.position.set(yon * (20 + (i % 6) * 5.5), -0.2, 0); sg.add(ag);
      });
    }

    // Mimari Katmanli Sehir Binalari (Kule, Teras, Cati Detayli) & Ust Gecit Viyaduk
    if (i % 22 === 0) {
      [-1, 1].forEach(yon => {
        const bh = 22 + ((i * 11) % 48), bw = 15 + (i % 6);
        const bg = new THREE.Group();
        const ana = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 16), new THREE.MeshStandardMaterial({map:binaTex, color: i%44===0?0xe2e8f0:0xcbd5e1, roughness:0.45, metalness:0.2}));
        ana.position.y = bh/2 - 1; ana.castShadow = true; bg.add(ana);
        const ustKat = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.65, 5, 10), new THREE.MeshStandardMaterial({map:binaTex, color:0x94a3b8, roughness:0.4}));
        ustKat.position.y = bh + 1.5; bg.add(ustKat);
        bg.position.set(yon * (42 + (i % 4) * 8), 0, 0); sg.add(bg);
      });
    }
    if (i === 75 || i === 150) {
      const viyaduk = new THREE.Mesh(new THREE.BoxGeometry(85, 2.2, 7), betonMat);
      viyaduk.position.set(0, 12.5, 0); viyaduk.castShadow = true; sg.add(viyaduk);
      [-17, 17].forEach(vx => {
        const ayak = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 13), betonMat);
        ayak.position.set(vx, 6.2, 0); sg.add(ayak);
      });
    }

    sg.userData = { zOffset: zLokal };
    yolGrup.add(sg); segmentler.push(sg);
  }
  scene.add(yolGrup);
  return segmentler;
};
