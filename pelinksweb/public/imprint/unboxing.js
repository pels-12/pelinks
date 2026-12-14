async function initialize3D() {

    const stage = document.getElementById("three-stage");
    const fallback = document.getElementById("hero-fallback");
    const replay = document.getElementById("replay");
    const skip = document.getElementById("skip");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    try {

        const THREE = await import(
            "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"
        );

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            37,
            stage.clientWidth / stage.clientHeight,
            0.1,
            100
        );

        camera.position.set(7, 5.5, 10);
        camera.lookAt(0, 1.4, 0);

        const lowPower = matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency || 8) <= 4;
        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: !lowPower,
            powerPreference: "low-power"
        });

        renderer.setSize(
            stage.clientWidth,
            stage.clientHeight
        );

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, lowPower ? 1.25 : 1.75)
        );

        renderer.shadowMap.enabled = true;

        renderer.shadowMap.type =
            THREE.PCFSoftShadowMap;

        renderer.toneMapping =
            THREE.ACESFilmicToneMapping;

        renderer.toneMappingExposure = 1.06;

        stage.appendChild(renderer.domElement);

        // Studio lighting

        scene.add(
            new THREE.HemisphereLight(
                0xffffff,
                0x758796,
                1.2
            )
        );

        const keyLight = new THREE.DirectionalLight(
            0xffffff,
            3.2
        );

        keyLight.position.set(-4, 7, 6);
        keyLight.castShadow = true;
        const shadowSize = lowPower ? 512 : 1024;
        keyLight.shadow.mapSize.set(shadowSize, shadowSize);

        keyLight.shadow.camera.left = -7;
        keyLight.shadow.camera.right = 7;
        keyLight.shadow.camera.top = 7;
        keyLight.shadow.camera.bottom = -7;

        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(
            0xb9c8d3,
            1.7
        );

        fillLight.position.set(-5, 3, -2);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0x9bb0bf, 2.4);
        rimLight.position.set(4, 5, -6);
        scene.add(rimLight);

        // Materials

        const blue = new THREE.MeshStandardMaterial({
            color: 0x003459,
            roughness: 0.72,
            metalness: 0.05
        });

        const darkBlue = new THREE.MeshStandardMaterial({
            color: 0x00243d,
            roughness: 0.8
        });

        const ivory = new THREE.MeshStandardMaterial({
            color: 0xf6f0df,
            roughness: 0.8
        });

        const black = new THREE.MeshStandardMaterial({
            color: 0x181818,
            roughness: 0.7
        });

        const gold = new THREE.MeshStandardMaterial({
            color: 0xc5a46c,
            roughness: 0.3,
            metalness: 0.65
        });

        const white = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.45
        });

        const ceramic = new THREE.MeshPhysicalMaterial({
            color: 0x003459,
            roughness: 0.22,
            clearcoat: 0.65,
            clearcoatRoughness: 0.25
        });

        function cube(width, height, depth, material) {

            const mesh = new THREE.Mesh(
                new THREE.BoxGeometry(
                    width, height, depth
                ),
                material
            );

            mesh.castShadow = true;
            mesh.receiveShadow = true;

            return mesh;

        }

        // Branding texture

        function brandTexture(
            background,
            foreground,
            word = "Pelinks.",
            italic = false
        ) {

            const canvas = document.createElement("canvas");
            canvas.width = 1024;
            canvas.height = 512;

            const context = canvas.getContext("2d");

            if (background) {
                context.fillStyle = background;
                context.fillRect(0, 0, 1024, 512);
                let seed = 37;
                for (let i = 0; i < 14000; i++) {
                    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
                    const x = seed % 1024;
                    const y = (seed >>> 13) % 512;
                    context.fillStyle = seed & 1024 ? "#ffffff12" : "#00000014";
                    context.fillRect(x, y, 2, 1);
                }
            }

            context.fillStyle = foreground;
            context.textAlign = "center";
            context.font = (italic ? "italic " : "") + "bold 155px Arial";

            context.fillText(word, 512, 260);

            context.font = "bold 39px Arial";

            context.fillText(
                "I M P R I N T",
                512,
                330
            );

            const texture = new THREE.CanvasTexture(canvas);

            texture.colorSpace = THREE.SRGBColorSpace;

            return texture;

        }

        const brandedBlue = new THREE.MeshStandardMaterial({
            map: brandTexture("#003459", "#ffffff"),
            roughness: 0.65
        });

        const brandedLid = new THREE.MeshStandardMaterial({
            map: brandTexture("#003459", "#ffffff", "Pelinks.", true),
            roughness: 0.72
        });
        const brandedCard = new THREE.MeshStandardMaterial({
            map: brandTexture("#003459", "#efd49e"),
            roughness: 0.66
        });

        function curvedBrand(radius, height, y, color) {
            const label = new THREE.Mesh(
                new THREE.CylinderGeometry(radius, radius, height, 24, 1, true, -0.88, 1.76),
                new THREE.MeshStandardMaterial({
                    map: brandTexture(null, color),
                    transparent: true,
                    depthWrite: false,
                    polygonOffset: true,
                    polygonOffsetFactor: -1
                })
            );
            label.position.y = y;
            return label;
        }

        const brandedIvory = new THREE.MeshStandardMaterial({
            map: brandTexture("#f6f0df", "#003459"),
            roughness: 0.8
        });

        const brandedBlack = new THREE.MeshStandardMaterial({
            map: brandTexture("#181818", "#c5a46c"),
            roughness: 0.6
        });

        // Main product presentation group

        const presentation = new THREE.Group();

        scene.add(presentation);

        // Hollow packaging box

        const box = new THREE.Group();

        presentation.add(box);

        const boxWidth = 3.3;
        const boxDepth = 2.5;
        const boxHeight = 1.35;
        const thickness = 0.08;

        const bottom = cube(
            boxWidth,
            thickness,
            boxDepth,
            blue
        );

        bottom.position.y = thickness / 2;
        box.add(bottom);

        const front = cube(
            boxWidth,
            boxHeight,
            thickness,
            [blue, blue, blue, blue, brandedBlue, darkBlue]
        );

        front.position.set(
            0,
            boxHeight / 2,
            boxDepth / 2
        );

        box.add(front);

        const back = cube(
            boxWidth,
            boxHeight,
            thickness,
            darkBlue
        );

        back.position.set(
            0,
            boxHeight / 2,
            -boxDepth / 2
        );

        box.add(back);

        const left = cube(
            thickness,
            boxHeight,
            boxDepth,
            blue
        );

        left.position.set(
            -boxWidth / 2,
            boxHeight / 2,
            0
        );

        box.add(left);

        const right = left.clone();
        right.position.x = boxWidth / 2;
        box.add(right);

        // Hinged opening lid

        const hinge = new THREE.Group();

        hinge.position.set(
            0,
            boxHeight,
            -boxDepth / 2
        );

        box.add(hinge);

        const lid = cube(
            boxWidth + 0.12,
            0.13,
            boxDepth + 0.12,
            [blue, blue, brandedBlue, brandedLid, blue, blue]
        );

        lid.position.set(
            0,
            0.065,
            boxDepth / 2
        );

        hinge.add(lid);

        // Products

        const products = [];

        function addProduct(group, target, rotation) {

            group.position.set(0, 0.65, 0);
            group.scale.setScalar(0.05);

            presentation.add(group);

            products.push({
                group,
                target: new THREE.Vector3(...target),
                rotation
            });

        }

        // Notebook

        const notebook = new THREE.Group();

        const notebookBody = cube(
            1.15, 1.55, 0.16, [black, black, black, black, brandedBlack, black]
        );

        notebook.add(notebookBody);

        const notebookPages = cube(
            1.06, 1.45, 0.12, ivory
        );

        notebookPages.position.x = 0.07;
        notebookPages.position.z = -0.025;

        notebook.add(notebookPages);

        const notebookBand = cube(
            0.055, 1.55, 0.175, gold
        );

        notebookBand.position.x = 0.4;

        notebook.add(notebookBand);

        addProduct(
            notebook,
            [-2.35, 2.45, 0.48],
            [-0.10, 0.16, -0.24]
        );

        // Ceramic mug

        const mug = new THREE.Group();

        const mugShape = [
            new THREE.Vector2(0, 0),
            new THREE.Vector2(0.43, 0),
            new THREE.Vector2(0.46, 0.05),
            new THREE.Vector2(0.46, 0.94),
            new THREE.Vector2(0.4, 0.94),
            new THREE.Vector2(0.4, 0.1),
            new THREE.Vector2(0, 0.1)
        ];

        const mugBody = new THREE.Mesh(
            new THREE.LatheGeometry(mugShape, 48),
            ceramic
        );

        mugBody.castShadow = true;
        mug.add(mugBody);
        mug.add(curvedBrand(0.462, 0.48, 0.48, "#ffffff"));

        const handle = new THREE.Mesh(
            new THREE.TorusGeometry(0.32, 0.08, 16, 40),
            ceramic
        );

        handle.position.set(0.47, 0.48, 0);
        handle.castShadow = true;

        mug.add(handle);

        addProduct(
            mug,
            [2.17, 2.25, 0.42],
            [0.08, 0.12, -0.15]
        );

        // Branded tote bag

        const tote = new THREE.Group();

        const toteBody = cube(
            1.4, 1.55, 0.16, [ivory, ivory, ivory, ivory, brandedIvory, ivory]
        );

        tote.add(toteBody);

        const toteHandleCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.4, 0.7, 0),
            new THREE.Vector3(-0.35, 1.3, 0),
            new THREE.Vector3(0, 1.47, 0),
            new THREE.Vector3(0.35, 1.3, 0),
            new THREE.Vector3(0.4, 0.7, 0)
        ]);

        const toteHandle = new THREE.Mesh(
            new THREE.TubeGeometry(
                toteHandleCurve,
                32,
                0.045,
                8,
                false
            ),
            ivory
        );

        tote.add(toteHandle);
        const rearHandle = toteHandle.clone();
        toteHandle.position.z = 0.075;
        rearHandle.position.z = -0.075;
        tote.add(rearHandle);

        addProduct(
            tote,
            [-0.18, 3.25, 0.18],
            [0.05, 0.18, 0.12]
        );

        // Business cards

        const cards = new THREE.Group();

        for (let i = 0; i < 6; i++) {

            const card = cube(
                1.1,
                0.025,
                0.65,
                i === 5 ? [blue, blue, brandedCard, blue, blue, blue] : white
            );

            card.position.y = i * 0.027;

            cards.add(card);

        }

        addProduct(
            cards,
            [-2.05, 0.85, 1.75],
            [0.28, 0.16, -0.15]
        );

        // Water bottle

        const bottle = new THREE.Group();

        const bottleBody = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.30, 0.30, 1.45, 40
            ),
            ivory
        );

        bottleBody.castShadow = true;
        bottle.add(bottleBody);
        bottle.add(curvedBrand(0.302, 0.52, 0, "#003459"));

        const bottleCap = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.21, 0.23, 0.2, 32
            ),
            black
        );

        bottleCap.position.y = 0.82;

        bottle.add(bottleCap);

        addProduct(
            bottle,
            [1.25, 0.87, 1.95],
            [0.08, 0.21, 0.30]
        );

        // Animation controller

        let animationStart = performance.now();
        let pointerX = 0;
        let pointerY = 0;
        let inView = true;
        let frameRequested = false;

        const duration = 5500;
        const productStart = new THREE.Vector3(0, 0.6, 0);
        let lastFrame = -Infinity;
        let skipped = false;

        const easeOut = value =>
            1 - Math.pow(1 - value, 3);

        const clamp = value =>
            Math.max(0, Math.min(1, value));

        stage.addEventListener("pointermove", event => {

            if (reducedMotion) return;

            const bounds = stage.getBoundingClientRect();

            pointerX =
                ((event.clientX - bounds.left) /
                    bounds.width - 0.5) * 0.35;

            pointerY =
                ((event.clientY - bounds.top) /
                    bounds.height - 0.5) * 0.15;

        });

        stage.addEventListener("pointerleave", () => {
            pointerX = 0;
            pointerY = 0;
        });

        replay.addEventListener("click", () => {
            animationStart = performance.now();
            skipped = false;
            skip.hidden = false;
            scheduleFrame();
        });

        skip.addEventListener("click", () => {
            skipped = true;
            replay.focus({ preventScroll: true });
            skip.hidden = true;
            scheduleFrame();
        });

        function scheduleFrame() {

            if (
                frameRequested ||
                !inView ||
                document.hidden
            ) return;

            frameRequested = true;
            requestAnimationFrame(render);

        }

        function render(now) {

            frameRequested = false;

            if (!inView || document.hidden) return;

            if (lowPower && !reducedMotion && now - lastFrame < 30) {
                scheduleFrame();
                return;
            }
            lastFrame = now;

            const elapsed = reducedMotion || skipped
                ? duration
                : now - animationStart;

            if (elapsed >= duration) skip.hidden = true;

            // Box rotates before opening

            const opening = easeOut(
                clamp((elapsed - 700) / 1700)
            );

            hinge.rotation.x = -opening * 2.2;

            // Reveal products individually

            products.forEach((item, index) => {

                const revealStart = 1600 + index * 180;

                const progress = easeOut(
                    clamp(
                        (elapsed - revealStart) / 1800
                    )
                );

                item.group.visible = progress > 0.005;

                item.group.position.lerpVectors(
                    productStart,
                    item.target,
                    progress
                );

                item.group.scale.setScalar(
                    Math.max(0.05, progress)
                );

                item.group.rotation.set(
                    item.rotation[0] * progress,
                    item.rotation[1] * progress,
                    item.rotation[2] * progress
                );

                if (
                    !reducedMotion &&
                    progress > 0.99
                ) {

                    item.group.position.y +=
                        Math.sin(
                            now * 0.0015 + index
                        ) * 0.065;

                }

            });

            const entranceRotation = reducedMotion
                ? 0
                : Math.max(0, 1 - elapsed / 1800) * 0.65;

            presentation.rotation.y +=
                (
                    pointerX +
                    entranceRotation -
                    presentation.rotation.y
                ) * 0.04;

            presentation.rotation.x +=
                (
                    pointerY -
                    presentation.rotation.x
                ) * 0.04;

            renderer.render(scene, camera);

            if (!reducedMotion) scheduleFrame();

        }

        // Responsive 3D canvas

        function resizeStage() {

            const width = stage.clientWidth;
            const height = stage.clientHeight;

            if (!width || !height) return;

            camera.aspect = width / height;

            camera.position.set(
                7,
                5.5,
                width < 500 ? 13.5 : 10
            );

            camera.lookAt(0, 1.5, 0);

            camera.updateProjectionMatrix();

            renderer.setSize(width, height);

            scheduleFrame();

        }

        if ("ResizeObserver" in window) {

            const resizeObserver = new ResizeObserver(
                resizeStage
            );

            resizeObserver.observe(stage);

        } else {

            window.addEventListener("resize", resizeStage);

        }

        // Suspend rendering when outside viewport

        if ("IntersectionObserver" in window) {

            const stageObserver = new IntersectionObserver(
                entries => {

                    inView = entries[0].isIntersecting;

                    if (inView) scheduleFrame();

                },
                { threshold: 0.01 }
            );

            stageObserver.observe(stage);

        }

        document.addEventListener(
            "visibilitychange",
            scheduleFrame
        );

        renderer.domElement.addEventListener(
            "webglcontextlost",
            event => {
                event.preventDefault();
                inView = false;
                fallback.hidden = false;
                fallback.textContent = "3D preview unavailable.";
                fallback.style.display = "grid";
                replay.hidden = true;
                skip.hidden = true;
                renderer.domElement.style.display = "none";
            }
        );

        fallback.style.display = "none";
        replay.hidden = reducedMotion;
        skip.hidden = reducedMotion;

        resizeStage();
        scheduleFrame();

    } catch (error) {

        console.warn("3D experience unavailable:", error);

        fallback.textContent = "3D preview unavailable.";
        fallback.style.display = "grid";
        replay.hidden = true;
        skip.hidden = true;

    }

}

const stage = document.getElementById("three-stage");

if ("IntersectionObserver" in window) {
    const loader = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        initialize3D();
    }, { rootMargin: "160px" });
    loader.observe(stage);
} else {
    initialize3D();
}
