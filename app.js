
// Escena, cámara y renderizador
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    5000
);
camera.position.set(0, 0, 1000);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Controles
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.1;
controls.zoomSpeed = 2;

// Fondo estrellado
const starGeometry = new THREE.BufferGeometry();
const starCount = 2000;
const starVertices = [];
for(let i=0; i<starCount; i++){
    const x = THREE.MathUtils.randFloatSpread(5000);
    const y = THREE.MathUtils.randFloatSpread(5000);
    const z = THREE.MathUtils.randFloatSpread(5000);
    starVertices.push(x, y, z);
}
starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 1 });
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// Luz ambiental
const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambientLight);

// Luz direccional para efecto de brillo
const directionalLight = new THREE.PointLight(0xffffff, 1.2);
directionalLight.position.set(0,0,0);
scene.add(directionalLight);

// Cargar texturas
const textureLoader = new THREE.TextureLoader();

// Función para crear objetos con texturas
function crearObjeto(tipo, nombre, pos) {
    let geometry, material, mesh;
    switch(tipo) {
        case 'estrella':
            geometry = new THREE.SphereGeometry(8, 32, 32);
            material = new THREE.MeshBasicMaterial({
                map: textureLoader.load('https://i.imgur.com/f1X7H4x.jpg')
            });
            break;
        case 'planeta':
            geometry = new THREE.SphereGeometry(4, 32, 32);
            material = new THREE.MeshPhongMaterial({
                map: textureLoader.load('https://i.imgur.com/7b6cV4X.jpg'),
                shininess: 30
            });
            break;
        case 'luna':
            geometry = new THREE.SphereGeometry(2, 32, 32);
            material = new THREE.MeshPhongMaterial({
                map: textureLoader.load('https://i.imgur.com/tz2r5KU.jpg')
            });
            break;
        case 'nebulosa':
            geometry = new THREE.SphereGeometry(15, 32, 32);
            material = new THREE.MeshBasicMaterial({
                map: textureLoader.load('https://i.imgur.com/XC0iIk0.png'),
                transparent: true,
                opacity: 0.6,
                blending: THREE.AdditiveBlending
            });
            break;
        default:
            geometry = new THREE.SphereGeometry(3, 32, 32);
            material = new THREE.MeshBasicMaterial({ color: 0xffffff });
    }
    mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(pos.x, pos.y, pos.z);
    mesh.userData = { nombre, tipo };
    scene.add(mesh);
    return mesh;
}

// Objetos del Sector 1
const sector1 = [
    { tipo: 'estrella', nombre: 'Betelgeuse', pos: {x:342, y:-278, z:411} },
    { tipo: 'planeta', nombre: 'Saiph II', pos: {x:346, y:-275, z:414} },
    { tipo: 'luna', nombre: 'Selara', pos: {x:347, y:-276, z:415} },
    { tipo: 'luna', nombre: 'Tynara', pos: {x:345, y:-274, z:413} },
    { tipo: 'estrella', nombre: 'Rigel', pos: {x:400, y:-200, z:350} },
    { tipo: 'planeta', nombre: 'Rigel I', pos: {x:402, y:-198, z:348} },
    { tipo: 'estrella', nombre: 'Bellatrix', pos: {x:380, y:-250, z:300} },
    { tipo: 'planeta', nombre: 'Bellatrix b', pos: {x:382, y:-252, z:303} },
    { tipo: 'estrella', nombre: 'Aldebarán', pos: {x:450, y:200, z:-380} },
    { tipo: 'planeta', nombre: 'Epsilon Tauri b', pos: {x:452, y:202, z:-378} },
    { tipo: 'luna', nombre: 'Titania', pos: {x:453, y:203, z:-377} },
    { tipo: 'estrella', nombre: 'Mintaka', pos: {x:320, y:150, z:400} },
    { tipo: 'estrella', nombre: 'Alnilam', pos: {x:330, y:160, z:420} },
    { tipo: 'estrella', nombre: 'Alnitak', pos: {x:340, y:140, z:430} },
    { tipo: 'nebulosa', nombre: 'Nebulosa X', pos: {x:360, y:100, z:380} }
];

// Crear objetos
sector1.forEach(obj => crearObjeto(obj.tipo, obj.nombre, obj.pos));

// Interacción con raycaster
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
function onMouseClick(event){
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = - (event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(scene.children);
    if(intersects.length > 0){
        const obj = intersects[0].object;
        alert(`Objeto: ${obj.userData.nombre}\nTipo: ${obj.userData.tipo}`);
    }
}
window.addEventListener('click', onMouseClick);

// Redimensionar ventana
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}, false);

// Animación
function animate(){
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
animate();
