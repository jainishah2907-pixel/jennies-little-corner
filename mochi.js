
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.z = 4.2;

const canvas = document.getElementById("mochi-canvas");

// INTERACTION
let mouseX = 0;
let mouseY = 0;

let lastInteraction = performance.now();
let clickTime = -10000;
let sleepyStart = -10000;

let isSleepy = false;

window.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;

    lastInteraction = performance.now();
    isSleepy = false;
});

canvas.addEventListener("click", () => {
    const now = performance.now();

    clickTime = now;
    lastInteraction = now;
    isSleepy = false;
});

// RENDERER
const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(170, 170);

// LIGHTING
scene.add(new THREE.AmbientLight(0xffffff, 1.7));

const mainLight = new THREE.DirectionalLight(0xffffff, 2.5);
mainLight.position.set(-3, 5, 5);
scene.add(mainLight);

const softLight = new THREE.PointLight(0xe6caff, 1.2);
softLight.position.set(3, -2, 4);
scene.add(softLight);

// MOCHI BODY
const geometry = new THREE.SphereGeometry(1, 96, 96);
const positions = geometry.attributes.position;

for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = positions.getZ(i);

    const width = 1.04 - (y * 0.10);
    const angle = Math.atan2(z, x);
    const roundedTriangle = 1 + 0.025 * Math.cos(angle * 3);

    positions.setXYZ(
        i,
        x * width * roundedTriangle,
        y * 0.94,
        z * width * roundedTriangle
    );
}

geometry.computeVertexNormals();

const bodyMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xcbbcf5,
    roughness: 0.2,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.12
});

const mochi = new THREE.Mesh(geometry, bodyMaterial);
mochi.scale.set(1.0, 0.96, 0.85);
scene.add(mochi);

// FACE GROUP
const face = new THREE.Group();
face.position.z = 0.25;
mochi.add(face);

// NORMAL OVAL EYES
const normalEyes = [];

function createEye(x) {
    const eye = new THREE.Group();

    const darkEye = new THREE.Mesh(
        new THREE.SphereGeometry(0.105, 40, 40),
        new THREE.MeshPhysicalMaterial({
            color: 0x30213c,
            roughness: 0.12,
            clearcoat: 1
        })
    );

    darkEye.scale.set(0.78, 1.3, 0.55);
    eye.add(darkEye);

    const shine = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
    );

    shine.position.set(-0.025, 0.045, 0.058);
    eye.add(shine);

    const tinyShine = new THREE.Mesh(
        new THREE.SphereGeometry(0.012, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
    );

    tinyShine.position.set(0.03, -0.025, 0.06);
    eye.add(tinyShine);

    eye.position.set(x, 0.07, 0.88);
    face.add(eye);

    normalEyes.push(eye);
}

createEye(-0.23);
createEye(0.23);

// CURVED HAPPY EYES
const happyEyes = [];

function createHappyEye(x, direction) {
    const points = [
        new THREE.Vector3(x - 0.065, 0.035, 0.91),
        new THREE.Vector3(x - 0.035, 0.085, 0.93),
        new THREE.Vector3(x, 0.10, 0.94),
        new THREE.Vector3(x + 0.035, 0.085, 0.93),
        new THREE.Vector3(x + 0.065, 0.035, 0.91)
    ];

    if (direction === -1) {
        points.reverse();
    }

    const curve = new THREE.CatmullRomCurve3(points);

    const happyEye = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, 0.018, 10, false),
        new THREE.MeshBasicMaterial({
            color: 0x30213c,
            depthTest: false
        })
    );

    happyEye.visible = false;
    face.add(happyEye);
    happyEyes.push(happyEye);
}

createHappyEye(-0.23, 1);
createHappyEye(0.23, -1);

// SLEEPY EYES
const sleepyEyes = [];

function createSleepyEye(x) {
    const points = [
        new THREE.Vector3(x - 0.065, 0.08, 0.94),
        new THREE.Vector3(x - 0.03, 0.055, 0.95),
        new THREE.Vector3(x, 0.05, 0.95),
        new THREE.Vector3(x + 0.03, 0.055, 0.95),
        new THREE.Vector3(x + 0.065, 0.08, 0.94)
    ];

    const curve = new THREE.CatmullRomCurve3(points);

    const sleepyEye = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, 0.018, 10, false),
        new THREE.MeshBasicMaterial({
            color: 0x493451,
            depthTest: false
        })
    );

    sleepyEye.visible = false;
    face.add(sleepyEye);
    sleepyEyes.push(sleepyEye);
}

createSleepyEye(-0.23);
createSleepyEye(0.23);

// ROSY CHEEKS
function createCheek(x) {
    const cheek = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 32, 32),
        new THREE.MeshBasicMaterial({
            color: 0xf3a9c9,
            transparent: true,
            opacity: 0.58,
            depthTest: false
        })
    );

    cheek.scale.set(1.5, 0.65, 0.18);
    cheek.position.set(x, -0.13, 0.87);
    face.add(cheek);
}

createCheek(-0.39);
createCheek(0.39);

// NORMAL SMILE
const smileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.055, -0.15, 0.90),
    new THREE.Vector3(0, -0.18, 0.92),
    new THREE.Vector3(0.055, -0.15, 0.90)
]);

const smile = new THREE.Mesh(
    new THREE.TubeGeometry(smileCurve, 24, 0.014, 10, false),
    new THREE.MeshBasicMaterial({
        color: 0x493451,
        depthTest: false
    })
);

face.add(smile);

// HAPPY SMILE
const happySmileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.075, -0.14, 0.92),
    new THREE.Vector3(0, -0.22, 0.95),
    new THREE.Vector3(0.075, -0.14, 0.92)
]);

const happySmile = new THREE.Mesh(
    new THREE.TubeGeometry(happySmileCurve, 24, 0.018, 10, false),
    new THREE.MeshBasicMaterial({
        color: 0x493451,
        depthTest: false
    })
);

happySmile.visible = false;
face.add(happySmile);

// SLEEPY MOUTH
const sleepyMouth = new THREE.Mesh(
    new THREE.SphereGeometry(0.025, 24, 24),
    new THREE.MeshBasicMaterial({
        color: 0x493451,
        depthTest: false
    })
);

sleepyMouth.scale.set(0.7, 1.2, 0.3);
sleepyMouth.position.set(0, -0.17, 0.94);
sleepyMouth.visible = false;
face.add(sleepyMouth);

// BLINKING
let nextBlink = performance.now() + 2500;
let blinking = false;
let blinkStart = 0;

function updateBlink(now) {
    if (!blinking && now >= nextBlink) {
        blinking = true;
        blinkStart = now;
    }

    if (blinking) {
        const progress = (now - blinkStart) / 150;

        const blinkAmount = Math.max(
            0,
            1 - Math.abs(progress - 0.5) * 2
        );

        normalEyes.forEach(eye => {
            eye.children[0].scale.y = 1.3 * (1 - blinkAmount * 0.92);
        });

        if (progress >= 1) {
            blinking = false;

            normalEyes.forEach(eye => {
                eye.children[0].scale.y = 1.3;
            });

            nextBlink = now + 2500 + Math.random() * 2500;
        }
    }
}

// ANIMATION
function animate() {
    requestAnimationFrame(animate);

    const time = performance.now() * 0.001;
    const now = performance.now();

    // SLEEP AFTER 15 SECONDS
    if (!isSleepy && now - lastInteraction >= 15000) {
        isSleepy = true;
        sleepyStart = now;
    }

    // WAKE UP AFTER 3 SECONDS
    if (isSleepy && now - sleepyStart >= 3000) {
        isSleepy = false;
        lastInteraction = now;
    }

    // CLICK EXPRESSION
    const elapsed = (now - clickTime) / 800;
    const isHappy = elapsed >= 0 && elapsed <= 1 && !isSleepy;

    normalEyes.forEach(eye => {
        eye.visible = !isHappy && !isSleepy;
    });

    happyEyes.forEach(eye => {
        eye.visible = isHappy;
    });

    sleepyEyes.forEach(eye => {
        eye.visible = isSleepy;
    });

    smile.visible = !isHappy && !isSleepy;
    happySmile.visible = isHappy;
    sleepyMouth.visible = isSleepy;

    // BLINKING
    if (!isHappy && !isSleepy) {
        updateBlink(now);
    } else {
        normalEyes.forEach(eye => {
            eye.children[0].scale.y = 1.3;
        });
    }

    // FLOATING
    const floatY = Math.sin(time * 2) * 0.035;

    // CLICK BOUNCE
    let bounce = 0;
    let squish = 0;

    if (elapsed >= 0 && elapsed <= 1 && !isSleepy) {
        bounce = Math.sin(elapsed * Math.PI) * 0.14;
        squish = Math.sin(elapsed * Math.PI) * 0.10;
    }

    // SLEEPY MOVEMENT
    const sleepyDroop = isSleepy
        ? Math.sin(time * 2) * 0.008
        : 0;

    mochi.position.y = floatY + bounce - (isSleepy ? 0.025 : 0);

    mochi.scale.x =
        1.0 + Math.sin(time * 3) * 0.015 + squish;

    mochi.scale.y =
        0.96 + Math.cos(time * 3) * 0.02 - squish + sleepyDroop;

    // CURSOR TRACKING
    mochi.rotation.z =
        Math.sin(time * 1.5) * 0.02 - mouseX * 0.08;

    mochi.rotation.y =
        Math.sin(time) * 0.06 + mouseX * 0.12;

    mochi.rotation.x = mouseY * 0.08;

    renderer.render(scene, camera);
}

animate();
