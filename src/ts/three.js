import * as THREE from 'three';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';

const canvas = document.querySelector(`canvas`);
const renderer = new THREE.WebGLRenderer({canvas, antialias: true});
const cube = new Testing(`asymmetric`);
//const colors = [`white`, `red`, `yellow`, `blue`, `orangered`, `lime`];
//const cube = new Testing(colors);
const cubeG = new THREE.Mesh(new THREE.BoxGeometry, materials);

const loader = new FontLoader();
loader.load('three/addons/fonts/helvetiker_regular.typeface.json', font =>
{
    const textGeo = new TextGeometry('5', {
        font: font,
        size: 0.4,
        height: 0.05,
    });
    
    textGeo.center(); 
    
    const textMesh = new THREE.Mesh(textGeo, material);
    //cubeG.add(textMesh);
}
);

function shuffle(cube, depth)
{
    for (let i = 0; i < depth; i++) {
        cube[moves[Math.floor(Math.random() * moves.length)]]();
    }
}

//shuffle(cube, 20);

const keys = {
    Escape: false, // open HUD
    ShiftLeft: false, // reverse move direction
    ControlLeft: false, // change cube logic viewpoint
    Backspace: false, // unshuffle
    Enter: false, // shuffle
    // rotation
    KeyW: false,
    KeyA: false,
    KeyS: false,
    KeyD: false,
    KeyQ: false,
    KeyE: false,
    move: {
        KeyH: `front`,
        KeyU: `row`,
        KeyI: `up`,
        KeyO: `column`,
        KeyP: `ahead`,
        KeyJ: `left`,
        KeyK: `down`,
        KeyL: `right`,
        Semicolon: `back`
    }
};

let cubeChanged = false;

function main()
{
	const fov = 120;
	const aspect = 2;
	const near = 0.1;
	const far = 4;
	const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);

	camera.position.z = 1.5;

	const scene = new THREE.Scene();
    const color = 0xFFFFFF;
    const intensity = 3;
    const light = new THREE.DirectionalLight(color, intensity);

    light.position.set(- 1, 2, 4);
    scene.add(light);
    scene.add(cubeG);

	function resizeRendererToDisplaySize(renderer)
    {
		const width = Math.floor(canvas.clientWidth * window.devicePixelRatio);
		const height = Math.floor(canvas.clientHeight * window.devicePixelRatio);
		const needResize = canvas.width !== width || canvas.height !== height;

		if (needResize) {
			renderer.setSize(width, height, false);
		}

		return needResize;
	}

    const rotationSpeed = Math.PI * 0.02;
    const rotationAxis = new THREE.Vector3();
    const targetRotation = new THREE.Quaternion();

    function render()
    {
        if (resizeRendererToDisplaySize(renderer)) {
            camera.aspect = canvas.clientWidth * (1 / canvas.clientHeight);
            camera.updateProjectionMatrix();
        }

        let dx = 0;
        let dy = 0;
        let dz = 0;

        if (keys.KeyW) dx += 1;
        if (keys.KeyD) dy += 1;
        if (keys.KeyQ) dz += 1;
        if (keys.KeyS) dx -= 1;
        if (keys.KeyA) dy -= 1;
        if (keys.KeyE) dz -= 1;

        if (dx !== 0 || dy !== 0 || dz !== 0) {
            rotationAxis.set(dx, dy, dz).normalize();
            rotationAxis.transformDirection(camera.matrixWorld);

            cubeG.worldToLocal(rotationAxis);

            targetRotation.setFromAxisAngle(rotationAxis, rotationSpeed);

            cubeG.quaternion.multiply(targetRotation);
        }

        if (cubeChanged) {
            paint(cube);
            cubeChanged = false;
        }

        renderer.render(scene, camera);
        requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
}

window.addEventListener(`keydown`, e =>
{
    if (e.code in keys) {
        keys[e.code] = true;
    } else if (e.code in keys.move) {
        if (!keys.ShiftLeft) {
            cube[keys.move[e.code]]();
        } else {
            cube[keys.move[e.code]](false);
        }

        cubeChanged = true;
    }
}
);

window.addEventListener(`keyup`, e =>
{
    if (e.code in keys) keys[e.code] = false;
}
);

//main();