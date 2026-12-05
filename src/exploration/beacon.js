import { AdditiveBlending, Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, TorusGeometry } from 'three';

// A navigation light, not a stand-in for scenery: a narrow mast and pad at
// the landing point, and a soft column tall enough to read from orbit.
// Drawn after the planet pass so it depth-tests against the real surface.
export function createBeacon() {
  const group = new Group();
  group.name = 'landing-beacon';
  group.matrixAutoUpdate = true;
  const amber = new Color('#ffb15a');
  const beamMat = new MeshBasicMaterial({
    color: amber, transparent: true, opacity: 0.28, blending: AdditiveBlending,
    depthWrite: false, depthTest: true, toneMapped: false,
  });
  const coreMat = new MeshBasicMaterial({
    color: '#fff4d8', transparent: true, opacity: 0.7, blending: AdditiveBlending,
    depthWrite: false, depthTest: true, toneMapped: false,
  });
  const solidMat = new MeshBasicMaterial({ color: '#ffe2a8', toneMapped: false });
  const beam = new Mesh(new CylinderGeometry(5, 14, 220, 20, 1, true), beamMat);
  beam.position.y = 110;
  const core = new Mesh(new CylinderGeometry(0.8, 2.4, 220, 12, 1, true), coreMat);
  core.position.y = 110;
  const mast = new Mesh(new CylinderGeometry(0.004, 0.006, 0.09, 8), solidMat);
  mast.position.y = 0.045;
  const pad = new Mesh(new TorusGeometry(0.07, 0.004, 8, 24), solidMat);
  pad.rotation.x = Math.PI / 2;
  pad.position.y = 0.004;
  group.add(beam, core, mast, pad);
  group.visible = false;
  return group;
}
