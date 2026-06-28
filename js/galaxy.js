const canvas = document.getElementById("galaxy-canvas");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(

    75,
    window.innerWidth / window.innerHeight,
    0.1,
    3000

);

camera.position.z = 18;

const renderer = new THREE.WebGLRenderer({

    canvas,
    alpha:true,
    antialias:true

});

renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));

renderer.setSize(

    window.innerWidth,
    window.innerHeight

);

const starGeometry = new THREE.BufferGeometry();

const STAR_COUNT = 15000;

const positions = new Float32Array(

    STAR_COUNT * 3

);

for(let i=0;i<STAR_COUNT;i++){

    positions[i*3] =

        (Math.random()-.5)*900;

    positions[i*3+1] =

        (Math.random()-.5)*900;

    positions[i*3+2] =

        (Math.random()-.5)*900;

}

starGeometry.setAttribute(

    "position",

    new THREE.BufferAttribute(

        positions,

        3

    )

);

const starMaterial = new THREE.PointsMaterial({

    color:0xffffff,

    size:1.2,

    transparent:true,

    opacity:.9,

    depthWrite:false

});

const stars = new THREE.Points(

    starGeometry,

    starMaterial

);

scene.add(stars);

const mouse = {

    x:0,

    y:0

};

window.addEventListener("mousemove",(e)=>{

    mouse.x =

        (e.clientX/window.innerWidth)*2-1;

    mouse.y =

        -(e.clientY/window.innerHeight)*2+1;

});

const galaxyGeometry = new THREE.TorusGeometry(

    5,
    .08,
    16,
    250

);

const galaxyMaterial = new THREE.MeshBasicMaterial({

    color:0x6ea8ff,

    transparent:true,

    opacity:.18

});

const galaxyRing = new THREE.Mesh(

    galaxyGeometry,
    galaxyMaterial

);

galaxyRing.rotation.x = Math.PI / 2;

scene.add(galaxyRing);

const ambient = new THREE.AmbientLight(

    0xffffff,
    1.2

);

scene.add(ambient);

window.addEventListener("resize",()=>{

    camera.aspect =

        window.innerWidth /
        window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(

        window.innerWidth,
        window.innerHeight

    );

    renderer.setPixelRatio(

        Math.min(window.devicePixelRatio,2)

    );

});

const clock = new THREE.Clock();

function animate(){

    requestAnimationFrame(animate);

    const t = clock.getElapsedTime();

    stars.rotation.y += .00018;
    stars.rotation.x += .00005;

    galaxyRing.rotation.z += .0015;

    camera.position.x +=

        (mouse.x * 2 - camera.position.x) * .02;

    camera.position.y +=

        (mouse.y * 2 - camera.position.y) * .02;

    camera.lookAt(scene.position);

    starMaterial.opacity =

        .8 + Math.sin(t * 2) * .08;

    renderer.render(

        scene,
        camera

    );

}

animate();