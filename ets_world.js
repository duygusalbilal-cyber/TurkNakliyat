// ETS Tarzi Virajli ve Egimli Otoyol, Arazi ve Dinamik Kamera Motoru
window.yolEgriX = function(z) { return Math.sin(z * 0.0045) * 42 + Math.cos(z * 0.0021) * 26; };
window.yolEgimY = function(z) { return Math.sin(z * 0.0038) * 7.5 + Math.cos(z * 0.0019) * 4.0; };

window.kurEtsSahnesi = function(scene, asfaltMat, cimenTex, binaTex, mermerTex) {
  const yolGrup = new THREE.Group();
  const segSayi = 180, segBoy = 5.0;
  const seritMat = new THREE.MeshBasicMaterial({color: 0xf8fafc});
  const emniyetMat = new THREE.MeshBasicMaterial({color: 0xf59e0b});
  const bariyerMat = new THREE.MeshStandardMaterial({color: 0x94a3b8, metalness: 0.75, roughness: 0.3});
  const refMat = new THREE.MeshBasicMaterial({color: 0xff3d00});
  const direkMat = new THREE.MeshStandardMaterial({color: 0x475569, metalness: 0.8});
  const ampulMat = new THREE.MeshBasicMaterial({color: 0xfef08a});

  const segmentler = [];
  for (let i = 0; i < segSayi; i++) {
    const sg = new THREE.Group();
    const zLokal = (i - 20) * segBoy;
    // 4 Seritli Asfalt Tablasi
    const zemin = new THREE.Mesh(new THREE.BoxGeometry(30, 0.4, segBoy + 0.35), asfaltMat);
    zemin.receiveShadow = true; sg.add(zemin);
    // Orta Refuj Beton + Celik Bariyer + Reflektor
    const refuj = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.05, segBoy + 0.2), bariyerMat);
    refuj.position.y = 0.65; sg.add(refuj);
    [-14.6, 14.6].forEach(bx => {
      const yanBar = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.85, segBoy + 0.2), bariyerMat);
      yanBar.position.set(bx, 0.55, 0); sg.add(yanBar);
      if (i % 3 === 0) {
        const ref = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.25), refMat);
        ref.position.set(bx > 0 ? bx - 0.2 : bx + 0.2, 0.72, 0); sg.add(ref);
      }
    });
    // Kesikli Beyaz Seritler ve Emniyet Seridi
    [-13.5, 13.5].forEach(ex => {
      const em = new THREE.Mesh(new THREE.PlaneGeometry(0.28, segBoy), emniyetMat);
      em.rotation.x = -Math.PI/2; em.position.set(ex, 0.22, 0); sg.add(em);
    });
    if (i % 4 < 2) {
      [-7.2, 7.2].forEach(sx => {
        const cizgi = new THREE.Mesh(new THREE.PlaneGeometry(0.32, segBoy * 0.9), seritMat);
        cizgi.rotation.x = -Math.PI/2; cizgi.position.set(sx, 0.22, 0); sg.add(cizgi);
      });
    }
    // Aydinlatma Direkleri ve Farkli Formda Agac/Cali Kumeleri
    if (i % 8 === 0) {
      [-15.2, 15.2].forEach(dx => {
        const d = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 10.5), direkMat);
        d.position.set(dx, 5.2, 0); sg.add(d);
        const kol = new THREE.Mesh(new THREE.BoxGeometry(dx > 0 ? -2.2 : 2.2, 0.16, 0.16), direkMat);
        kol.position.set(dx + (dx > 0 ? -1 : 1), 10.3, 0); sg.add(kol);
        const lamba = new THREE.Mesh(new THREE.SphereGeometry(0.28), ampulMat);
        lamba.position.set(dx + (dx > 0 ? -2 : 2), 10.15, 0); sg.add(lamba);
      });
    }
    if (i % 5 === 0) {
      [-1, 1].forEach(yon => {
        const agacTip = (i + yon) % 3;
        const ag = new THREE.Group();
        const gov = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.42, 3.2), new THREE.MeshStandardMaterial({color:0x4a3525}));
        gov.position.y = 1.6; ag.add(gov);
        const tac = agacTip === 0
          ? new THREE.Mesh(new THREE.ConeGeometry(2.8, 7.5, 9), new THREE.MeshStandardMaterial({color:0x14532d, roughness:0.85}))
          : new THREE.Mesh(new THREE.DodecahedronGeometry(2.9 + (i%3)*0.5, 1), new THREE.MeshStandardMaterial({color:agacTip===1?0x166534:0x3f6212, roughness:0.8}));
        tac.position.y = 5.2; tac.castShadow = true; ag.add(tac);
        ag.position.set(yon * (19 + (i % 5) * 4.5), -0.3, 0); sg.add(ag);
      });
    }
    // Farkli Yukseklik ve Mimariye Sahip Sehir Binalari & Viyaduk Ayaklari
    if (i % 16 === 0) {
      [-1, 1].forEach(yon => {
        const bh = 16 + ((i * 7) % 38), bw = 13 + (i % 7);
        const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 15), new THREE.MeshStandardMaterial({map:binaTex, color: i%32===0?0xe2e8f0:0xcbd5e1, roughness:0.55}));
        b.position.set(yon * (36 + (i % 4) * 6), bh/2 - 2, 0); b.castShadow = true; sg.add(b);
      });
    }
    sg.userData = { zOffset: zLokal };
    yolGrup.add(sg); segmentler.push(sg);
  }
  scene.add(yolGrup);
  return segmentler;
};
