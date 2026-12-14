(function () {
  window.createQuietDaysRida = function (T, scene) {
    const root = new T.Group();
    root.name = 'Rida_Player';
    const bones = [];
    const ids = {};
    const makeBone = (name, parent, position) => {
      const bone = new T.Bone();
      bone.name = name;
      bone.position.set(...position);
      bones.push(bone);
      ids[name] = bones.length - 1;
      (parent || root).add(bone);
      return bone;
    };

    const hips = makeBone('Hips', null, [0, 0.82, 0]);
    const spine = makeBone('Spine', hips, [0, 0.17, 0]);
    const chest = makeBone('Chest', spine, [0, 0.26, 0]);
    const neck = makeBone('Neck', chest, [0, 0.28, 0]);
    makeBone('Head', neck, [0, 0.12, 0]);
    const arms = {};
    for (const [side, x] of [['L', -0.27], ['R', 0.27]]) {
      const upper = makeBone(`UpperArm_${side}`, chest, [x, 0.18, 0]);
      const lower = makeBone(`Forearm_${side}`, upper, [side === 'L' ? 0.02 : -0.02, -0.31, 0]);
      const hand = makeBone(`Hand_${side}`, lower, [0, -0.34, 0]);
      arms[side] = { upper, lower, hand };
    }

    const legs = {};
    for (const [side, x] of [['L', -0.105], ['R', 0.105]]) {
      const thigh = makeBone(`Thigh_${side}`, hips, [x, -0.06, 0]);
      const shin = makeBone(`Shin_${side}`, thigh, [0, -0.4, 0]);
      const foot = makeBone(`Foot_${side}`, shin, [0, -0.36, 0]);
      legs[side] = { thigh, shin, foot };
    }

    const positions = [];
    const normals = [];
    const colors = [];
    const skinIndices = [];
    const skinWeights = [];
    const indices = [];

    function addPart(geometry, color, bone, position, rotation = [0, 0, 0], scale = [1, 1, 1]) {
      const transform = new T.Object3D();
      transform.position.set(...position);
      transform.rotation.set(...rotation);
      transform.scale.set(...scale);
      transform.updateMatrix();
      geometry.applyMatrix4(transform.matrix);
      if (!geometry.getAttribute('normal')) geometry.computeVertexNormals();

      const p = geometry.getAttribute('position');
      const n = geometry.getAttribute('normal');
      const base = positions.length / 3;
      const tint = new T.Color(color);
      for (let i = 0; i < p.count; i++) {
        positions.push(p.getX(i), p.getY(i), p.getZ(i));
        normals.push(n.getX(i), n.getY(i), n.getZ(i));
        colors.push(tint.r, tint.g, tint.b);
        skinIndices.push(bone, 0, 0, 0);
        skinWeights.push(1, 0, 0, 0);
      }

      const index = geometry.getIndex();
      if (index) {
        for (let i = 0; i < index.count; i++) indices.push(base + index.getX(i));
      } else {
        for (let i = 0; i < p.count; i++) indices.push(base + i);
      }
      geometry.dispose();
    }

    const skin = 0xb88970;
    const shirt = 0x536d66;
    const pants = 0x454746;
    const shoe = 0x342b27;
    const hair = 0x26221f;
    const clothDetail = 0x78877d;
    const shirtGeometry = new T.SphereGeometry(1, 24, 16);
    addPart(shirtGeometry, shirt, ids.Chest, [0, 1.2, 0], [0, 0, 0], [0.225, 0.32, 0.14]);
    addPart(new T.SphereGeometry(1, 20, 12), pants, ids.Hips, [0, 0.83, 0], [0, 0, 0], [0.19, 0.13, 0.13]);
    addPart(new T.CapsuleGeometry(0.052, 0.08, 4, 12), skin, ids.Neck, [0, 1.53, 0]);
    addPart(new T.SphereGeometry(1, 24, 18), skin, ids.Head, [0, 1.735, 0], [0, 0, 0], [0.125, 0.17, 0.115]);
    addPart(new T.SphereGeometry(1, 20, 12), hair, ids.Head, [0, 1.835, 0.012], [0, 0, 0], [0.132, 0.075, 0.12]);
    addPart(new T.SphereGeometry(1, 16, 10), hair, ids.Head, [-0.119, 1.765, 0.012], [0, 0, 0], [0.022, 0.09, 0.09]);
    addPart(new T.SphereGeometry(1, 16, 10), hair, ids.Head, [0.119, 1.765, 0.012], [0, 0, 0], [0.022, 0.09, 0.09]);
    for (const side of ['L', 'R']) {
      const x = side === 'L' ? -1 : 1;
      addPart(new T.SphereGeometry(1, 12, 8), skin, ids.Head, [x * 0.127, 1.72, 0], [0, 0, 0], [0.025, 0.038, 0.027]);
      addPart(new T.SphereGeometry(1, 12, 8), 0xf0dfca, ids.Head, [x * 0.047, 1.755, -0.097], [0, 0, 0], [0.023, 0.013, 0.012]);
      addPart(new T.SphereGeometry(1, 10, 8), 0x33231f, ids.Head, [x * 0.047, 1.755, -0.108], [0, 0, 0], [0.009, 0.011, 0.008]);
      addPart(new T.SphereGeometry(1, 10, 6), hair, ids.Head, [x * 0.047, 1.778, -0.096], [0, 0, x * -0.12], [0.027, 0.008, 0.01]);
    }
    addPart(new T.SphereGeometry(1, 12, 8), skin, ids.Head, [0, 1.716, -0.119], [0, 0, 0], [0.018, 0.026, 0.022]);
    addPart(new T.SphereGeometry(1, 12, 8), 0x75463d, ids.Head, [0, 1.676, -0.105], [0, 0, 0], [0.025, 0.006, 0.008]);
    addPart(new T.CylinderGeometry(0.12, 0.09, 0.035, 16), shirt, ids.Chest, [0, 1.49, -0.005]);
    addPart(new T.BoxGeometry(0.012, 0.12, 0.008), clothDetail, ids.Chest, [0, 1.27, -0.137]);
    addPart(new T.BoxGeometry(0.08, 0.06, 0.012), clothDetail, ids.Chest, [0.105, 1.31, -0.128]);
    addPart(new T.BoxGeometry(0.39, 0.035, 0.24), shoe, ids.Hips, [0, 0.9, 0]);

    for (const side of ['L', 'R']) {
      const x = side === 'L' ? -0.11 : 0.11;
      addPart(new T.CapsuleGeometry(0.078, 0.23, 4, 12), pants, ids[`Thigh_${side}`], [x, 0.54, 0]);
      addPart(new T.CapsuleGeometry(0.054, 0.22, 4, 12), pants, ids[`Shin_${side}`], [x, 0.17, 0]);
      addPart(new T.SphereGeometry(1, 16, 10), shoe, ids[`Foot_${side}`], [x, 0.055, -0.045], [0, 0, 0], [0.075, 0.04, 0.115]);
      addPart(new T.BoxGeometry(0.12, 0.018, 0.2), 0x171514, ids[`Foot_${side}`], [x, 0.03, -0.045]);
      const armX = side === 'L' ? -0.35 : 0.35;
      addPart(new T.SphereGeometry(1, 16, 12), shirt, ids[`UpperArm_${side}`], [armX, 1.31, 0], [0, 0, side === 'L' ? 0.05 : -0.05], [0.085, 0.22, 0.085]);
      addPart(new T.CapsuleGeometry(0.055, 0.2, 4, 12), shirt, ids[`Forearm_${side}`], [armX, 0.96, 0]);
      addPart(new T.SphereGeometry(1, 12, 8), clothDetail, ids[`Forearm_${side}`], [armX, 0.79, 0], [0, 0, 0], [0.06, 0.025, 0.06]);
      addPart(new T.SphereGeometry(1, 16, 10), skin, ids[`Hand_${side}`], [armX, 0.77, 0], [0, 0, 0], [0.055, 0.07, 0.045]);
      for (let finger = 0; finger < 3; finger++) {
        addPart(new T.CapsuleGeometry(0.012, 0.035, 3, 8), skin, ids[`Hand_${side}`], [armX + (finger - 1) * 0.023, 0.72, -0.008]);
      }
    }

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
    geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    geometry.setAttribute('skinIndex', new T.Uint16BufferAttribute(skinIndices, 4));
    geometry.setAttribute('skinWeight', new T.Float32BufferAttribute(skinWeights, 4));
    geometry.setIndex(indices);
    geometry.computeBoundingSphere();

    const mesh = new T.SkinnedMesh(geometry, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 }));
    mesh.name = 'Rida_SkinnedMesh';
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    root.add(mesh);
    root.updateMatrixWorld(true);
    mesh.bind(new T.Skeleton(bones));

    function rotationTrack(name, times, angles) {
      const values = [];
      for (const angle of angles) {
        const q = new T.Quaternion().setFromEuler(new T.Euler(angle, 0, 0));
        values.push(q.x, q.y, q.z, q.w);
      }
      return new T.QuaternionKeyframeTrack(`${name}.quaternion`, times, values);
    }
    const walk = new T.AnimationClip('Walk', 1, [
      rotationTrack('Thigh_L', [0, 0.5, 1], [0.45, -0.45, 0.45]),
      rotationTrack('Thigh_R', [0, 0.5, 1], [-0.45, 0.45, -0.45]),
      rotationTrack('Shin_L', [0, 0.5, 1], [0, 0.3, 0]),
      rotationTrack('Shin_R', [0, 0.5, 1], [0.3, 0, 0.3]),
      rotationTrack('UpperArm_L', [0, 0.5, 1], [-0.24, 0.24, -0.24]),
      rotationTrack('UpperArm_R', [0, 0.5, 1], [0.24, -0.24, 0.24]),
    ]);
    const idle = new T.AnimationClip('Idle', 2, [
      rotationTrack('Spine', [0, 1, 2], [-0.012, 0.012, -0.012]),
    ]);

    const helper = new T.SkeletonHelper(root);
    helper.visible = false;
    helper.material.depthTest = false;
    helper.renderOrder = 10;
    root.add(helper);
    root.visible = false;
    scene.add(root);

    const character = { root, mesh, skeleton: mesh.skeleton, bones, ids, helper, legs, arms, spine, head: bones[ids.Head], animations: [walk, idle] };
    window.quietDaysRida = character;
    return character;
  };
})();
