import { AdditiveBlending, Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, TorusGeometry, Vector3 } from 'three';

// Kilometres. The landing point (the group's origin) is empty below head
// height: the mark is a ring and four pylons you stand among, and the column
// starts above you. From a few kilometres straight above, the ring and the
// cross read as a landing mark; the shaft is the light you follow in from the side.
const AMBER = new Color('#ffb15a');

export function createBeacon() {
  const group = new Group();
  group.name = 'landing-beacon';
  const beamMat = new MeshBasicMaterial({
    color: AMBER, transparent: true, opacity: 0.45, blending: AdditiveBlending,
    depthWrite: false, depthTest: true, toneMapped: false,
  });
  const coreMat = new MeshBasicMaterial({
    color: '#fff6df', transparent: true, opacity: 0.9, blending: AdditiveBlending,
    depthWrite: false, depthTest: true, toneMapped: false,
  });
  const solid = new MeshBasicMaterial({ color: '#ffe2a8', toneMapped: false });

  // Outer mark, 700 m across: the thing you see looking straight down.
  const outer = new Mesh(new TorusGeometry(0.35, 0.012, 8, 64), beamMat);
  outer.rotation.x = Math.PI / 2;
  outer.position.y = 0.01;
  // Inner ring, 90 m across, with a gap in the middle.
  const inner = new Mesh(new TorusGeometry(0.045, 0.004, 8, 40), solid);
  inner.rotation.x = Math.PI / 2;
  inner.position.y = 0.006;
  // Four bars from the inner ring toward the outer one, stopping short of the centre.
  const bar = new CylinderGeometry(0.006, 0.006, 0.28, 6);
  const up = new Vector3(0, 1, 0);
  for (let i = 0; i < 4; i++) {
    const arm = new Mesh(bar, beamMat);
    const a = i * Math.PI / 2;
    const outward = new Vector3(Math.cos(a), 0, Math.sin(a));
    arm.quaternion.setFromUnitVectors(up, outward);
    arm.position.copy(outward).multiplyScalar(0.19);
    arm.position.y = 0.012;
    group.add(arm);
  }
  const post = new CylinderGeometry(0.003, 0.004, 0.04, 6);
  for (let i = 0; i < 4; i++) {
    const pylon = new Mesh(post, solid);
    const a = i * Math.PI / 2 + Math.PI / 4;
    pylon.position.set(Math.cos(a) * 0.045, 0.026, Math.sin(a) * 0.045);
    group.add(pylon);
  }
  // Lamp just above head height, so looking up from the pad you see it,
  // and you are not standing inside a mesh.
  const lamp = new Mesh(new CylinderGeometry(0.008, 0.014, 0.006, 16), coreMat);
  lamp.position.y = 0.07;
  // Shaft from above the lamp to 2.5 km. Narrow enough that the pad's centre
  // is outside it; wide enough to read as a column from a few hundred metres.
  const shaft = new Mesh(new CylinderGeometry(0.02, 0.012, 2.4, 16, 1, true), beamMat);
  shaft.position.y = 1.28;
  const shaftCore = new Mesh(new CylinderGeometry(0.006, 0.004, 2.4, 10, 1, true), coreMat);
  shaftCore.position.y = 1.28;

  group.add(outer, inner, lamp, shaft, shaftCore);
  group.visible = false;
  return group;
}
