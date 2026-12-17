(function () {
  window.createQuietDaysFurniture = function (THREE, scene, act, block) {
    const group = new THREE.Group();
    group.name = 'QuietDays_DetailedFurniture';
    scene.add(group);

    const material = (color, roughness = 0.75, metalness = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness });

    const wood = material(0x4a2c1b, 0.58);
    const lightWood = material(0x795139, 0.62);
    const darkWood = material(0x2d1d14, 0.55);
    const fabric = material(0x7b7d72, 0.96);
    const linen = material(0xd1c9b7, 0.98);
    const green = material(0x485b43, 0.88);
    const cream = material(0xbeb49f, 0.9);
    const metal = material(0x9a8050, 0.3, 0.72);
    const glass = material(0x9db8c4, 0.12, 0.2);

    function roundedBoxGeometry(width, height, depth) {
      const radius = Math.min(0.045, width * 0.18, height * 0.18, depth * 0.18);
      const halfWidth = width / 2;
      const halfHeight = height / 2;
      const shape = new THREE.Shape();
      shape.moveTo(-halfWidth + radius, -halfHeight);
      shape.lineTo(halfWidth - radius, -halfHeight);
      shape.quadraticCurveTo(halfWidth, -halfHeight, halfWidth, -halfHeight + radius);
      shape.lineTo(halfWidth, halfHeight - radius);
      shape.quadraticCurveTo(halfWidth, halfHeight, halfWidth - radius, halfHeight);
      shape.lineTo(-halfWidth + radius, halfHeight);
      shape.quadraticCurveTo(-halfWidth, halfHeight, -halfWidth, halfHeight - radius);
      shape.lineTo(-halfWidth, -halfHeight + radius);
      shape.quadraticCurveTo(-halfWidth, -halfHeight, -halfWidth + radius, -halfHeight);
      const bevel = Math.min(radius * 0.55, depth * 0.2);
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: Math.max(0.001, depth - bevel * 2),
        bevelEnabled: bevel > 0.001,
        bevelSegments: 3,
        bevelSize: bevel,
        bevelThickness: bevel,
        curveSegments: 3,
      });
      geometry.translate(0, 0, -(depth - bevel * 2) / 2);
      return geometry;
    }

    function box(name, size, position, mat, rotationY = 0) {
      const geometry = roundedBoxGeometry(size[0], size[1], size[2]);
      const mesh = new THREE.Mesh(geometry, mat);
      mesh.name = name;
      mesh.position.set(position[0], position[1], position[2]);
      mesh.rotation.y = rotationY;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    }

    function cylinder(name, radius, depth, position, mat, segments = 24) {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, depth, segments),
        mat
      );
      mesh.name = name;
      mesh.position.set(position[0], position[1], position[2]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    }

    function sphere(name, size, position, mat) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(1, 20, 14),
        mat
      );
      mesh.name = name;
      mesh.position.set(position[0], position[1], position[2]);
      mesh.scale.set(size[0], size[1], size[2]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    }

    // Bed is supplied by the detailed local GLB model.
    act(box('QD_Bed_Interaction', [1.66, 0.08, 2.20], [-1.22, 0.86, -1.20],
      new THREE.MeshBasicMaterial({ visible: false })), 'السرير',
      () => window.dispatchEvent(new CustomEvent('quietdays:sit-bed')));

    // Bedside table and two-drawer nightstand.
    box('QD_Nightstand', [0.64, 0.66, 0.52], [-2.10, 0.34, -0.72], lightWood);
    box('QD_Nightstand_Drawer', [0.52, 0.20, 0.025], [-2.10, 0.43, -1.00], wood);
    cylinder('QD_Nightstand_Knob', 0.035, 0.035, [-2.10, 0.43, -1.025], metal);
    box('QD_Nightstand_Books', [0.34, 0.055, 0.24], [-2.10, 0.69, -0.72], linen);
    cylinder('QD_Lamp_Base', 0.13, 0.055, [-2.10, 0.72, -0.72], metal);
    cylinder('QD_Lamp_Pole', 0.018, 0.32, [-2.10, 0.92, -0.72], metal);
    cylinder('QD_Lamp_Shade', 0.18, 0.22, [-2.10, 1.12, -0.72], cream, 24).scale.x = 1.25;
    block(-2.42, -1.78, -0.98, -0.46);

    // Desk with monitor, keyboard, chair and work light.
    box('QD_Monitor', [0.82, 0.48, 0.08], [0.62, 1.20, -2.31], darkWood);
    box('QD_Monitor_Screen', [0.72, 0.38, 0.012], [0.62, 1.20, -2.257], glass);
    box('QD_Monitor_Stand', [0.09, 0.26, 0.07], [0.62, 0.91, -2.31], metal);
    box('QD_Monitor_Foot', [0.34, 0.035, 0.20], [0.62, 0.79, -2.31], metal);
    box('QD_Keyboard', [0.55, 0.035, 0.18], [0.62, 0.86, -1.98], darkWood);
    sphere('QD_Mouse', [0.08, 0.035, 0.11], [1.05, 0.87, -1.98], darkWood);
    cylinder('QD_Desk_Lamp_Base', 0.11, 0.04, [-0.12, 0.85, -1.96], metal);
    cylinder('QD_Desk_Lamp_Pole', 0.018, 0.55, [-0.12, 1.12, -1.96], metal);
    cylinder('QD_Desk_Lamp_Shade', 0.16, 0.16, [-0.12, 1.40, -1.96], cream);
    block(-0.24, 1.48, -2.48, -1.72);

    box('QD_Chair_Seat', [0.62, 0.12, 0.58], [0.62, 0.58, -1.35], fabric);
    box('QD_Chair_Back', [0.62, 0.68, 0.12], [0.62, 0.98, -1.12], fabric);
    cylinder('QD_Chair_Post', 0.055, 0.48, [0.62, 0.30, -1.35], metal);
    cylinder('QD_Chair_Base', 0.28, 0.08, [0.62, 0.10, -1.35], metal);
    block(0.22, 1.02, -1.70, -1.03);

    // Wardrobe with hinged doors.
    box('QD_Wardrobe_Body', [1.02, 2.20, 0.58], [1.86, 1.10, 1.62], wood);
    box('QD_Wardrobe_Opening', [0.86, 1.78, 0.025], [1.86, 1.10, 1.315], darkWood);
    const wardrobeDoors = [[1.38, 1], [2.34, -1]].map(([hingeX, direction], index) => {
      const door = new THREE.Group();
      door.name = `QD_Wardrobe_Hinge_${index}`;
      door.position.set(hingeX, 1.10, 1.302);
      group.add(door);
      const centerOffset = index === 0 ? 0.23 : -0.23;
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.02, 0.055), lightWood);
      panel.name = `QD_Wardrobe_Door_${index}`;
      panel.position.set(centerOffset, 0, 0);
      panel.castShadow = true;
      panel.receiveShadow = true;
      door.add(panel);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 16), metal);
      handle.name = `QD_Wardrobe_Handle_${index}`;
      handle.position.set(index === 0 ? 0.45 : -0.45, 0, -0.052);
      handle.castShadow = true;
      door.add(handle);
      return [door, direction];
    });
    act(box('QD_Wardrobe_Interaction', [1.06, 2.12, 0.64], [1.86, 1.10, 1.62],
      new THREE.MeshBasicMaterial({ visible: false })), 'الخزانة',
      () => window.dispatchEvent(new CustomEvent('quietdays:toggle-wardrobe')));
    block(1.32, 2.40, 1.30, 1.94);

    // Reading chair, low table and woven rug.
    box('QD_Rug', [2.85, 0.035, 1.45], [0.05, 0.028, -0.60], cream);
    box('QD_Coffee_Table_Top', [1.24, 0.10, 0.62], [0.05, 0.46, -0.58], lightWood);
    for (const x of [-0.49, 0.59]) {
      for (const z of [-0.78, -0.38]) {
        box('QD_Coffee_Table_Leg', [0.08, 0.42, 0.08], [x, 0.22, z], wood);
      }
    }
    block(-0.57, 0.67, -0.89, -0.27);

    box('QD_Reading_Chair_Seat', [0.82, 0.18, 0.78], [1.55, 0.45, -0.42], green);
    box('QD_Reading_Chair_Back', [0.82, 0.82, 0.16], [1.55, 0.88, -0.10], green);
    box('QD_Reading_Chair_L', [0.16, 0.50, 0.78], [1.06, 0.62, -0.42], green);
    box('QD_Reading_Chair_R', [0.16, 0.50, 0.78], [2.04, 0.62, -0.42], green);
    block(1.02, 2.08, -0.83, 0.02);

    // Shelf, books and plant.
    box('QD_Shelf_Back', [1.28, 2.10, 0.08], [-2.02, 1.05, 1.55], darkWood);
    for (const x of [-2.62, -1.42]) {
      box('QD_Shelf_Side', [0.08, 2.10, 0.42], [x, 1.05, 1.55], wood);
    }
    for (const y of [0.18, 0.70, 1.22, 1.74, 2.08]) {
      box('QD_Shelf_Board', [1.28, 0.07, 0.42], [-2.02, y, 1.55], lightWood);
    }
    const bookColors = [0x4b5d52, 0x7d4b3a, 0x3d4a61, 0xa89573];
    for (let shelf = 0; shelf < 4; shelf++) {
      for (let i = 0; i < 5; i++) {
        box(
          `QD_Book_${shelf}_${i}`,
          [0.14, 0.32 + (i % 2) * 0.08, 0.22],
          [-2.48 + i * 0.19, 0.38 + shelf * 0.52, 1.43],
          material(bookColors[(i + shelf) % bookColors.length], 0.84)
        );
      }
    }
    block(-2.66, -1.38, 1.34, 1.76);

    cylinder('QD_Plant_Pot', 0.25, 0.42, [2.32, 0.21, 0.72], cream);
    cylinder('QD_Plant_Soil', 0.21, 0.025, [2.32, 0.42, 0.72], darkWood);
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI / 4;
      sphere(
        `QD_Plant_Leaf_${i}`,
        [0.09, 0.34, 0.12],
        [2.32 + Math.cos(angle) * 0.20, 0.76 + (i % 3) * 0.10, 0.72 + Math.sin(angle) * 0.16],
        green
      );
    }
    block(2.02, 2.62, 0.42, 1.02);

    group.updateMatrixWorld(true);
    return { group, doors: wardrobeDoors };
  };
})();
