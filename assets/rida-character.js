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
    addPart(new T.CylinderGeometry(0.17, 0.23, 0.58, 14), shirt, ids.Chest, [0, 1.14, 0]);
    addPart(new T.BoxGeometry(0.37, 0.23, 0.23), pants, ids.Hips, [0, 0.81, 0]);
    addPart(new T.CylinderGeometry(0.058, 0.073, 0.16, 10), skin, ids.Neck, [0, 1.53, 0]);
    addPart(new T.SphereGeometry(0.14, 16, 12), skin, ids.Head, [0, 1.73, 0]);
    addPart(new T.SphereGeometry(0.142, 14, 10), hair, ids.Head, [0, 1.82, 0.012], [0, 0, 0], [1, 0.52, 1.03]);

    for (const side of ['L', 'R']) {
      const x = side === 'L' ? -0.11 : 0.11;
      addPart(new T.CylinderGeometry(0.09, 0.078, 0.42, 10), pants, ids[`Thigh_${side}`], [x, 0.54, 0]);
      addPart(new T.CylinderGeometry(0.064, 0.055, 0.36, 10), pants, ids[`Shin_${side}`], [x, 0.17, 0]);
      addPart(new T.BoxGeometry(0.14, 0.08, 0.23), shoe, ids[`Foot_${side}`], [x, 0.055, -0.045]);
      const armX = side === 'L' ? -0.35 : 0.35;
      addPart(new T.CylinderGeometry(0.075, 0.064, 0.37, 10), shirt, ids[`UpperArm_${side}`], [armX, 1.31, 0], [0, 0, side === 'L' ? 0.05 : -0.05]);
      addPart(new T.CylinderGeometry(0.057, 0.05, 0.33, 10), shirt, ids[`Forearm_${side}`], [armX, 0.96, 0]);
      addPart(new T.SphereGeometry(0.06, 10, 8), skin, ids[`Hand_${side}`], [armX, 0.77, 0]);
      addPart(new T.SphereGeometry(0.013, 8, 6), 0x241d19, ids.Head, [side === 'L' ? 0.048 : -0.048, 1.75, -0.126]);
    }
    addPart(new T.SphereGeometry(0.024, 8, 6), skin, ids.Head, [0, 1.70, -0.14]);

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
