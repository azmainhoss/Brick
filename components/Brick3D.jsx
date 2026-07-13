"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Brick3D({
  float = true,
  className = "",
  spotlightIntensity = 40,
  glowColor = "#E8601C",
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 8.5;

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 3. Procedural Clay Texture Generator
    const createBrickTexture = () => {
      const texCanvas = document.createElement("canvas");
      texCanvas.width = 512;
      texCanvas.height = 512;
      const texCtx = texCanvas.getContext("2d");

      // Terracotta clay base red
      texCtx.fillStyle = "#B5451B";
      texCtx.fillRect(0, 0, 512, 512);

      // Denser coarse dark pores and ember hotspots
      for (let i = 0; i < 24000; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const radius = Math.random() * 3.5 + 0.5;
        const randVal = Math.random();

        if (randVal < 0.45) {
          // Deep carbon soot cracks
          texCtx.fillStyle = `rgba(25, 6, 3, ${Math.random() * 0.95})`;
        } else if (randVal < 0.78) {
          // Kiln flash burns
          texCtx.fillStyle = `rgba(245, 100, 40, ${Math.random() * 0.5})`;
        } else {
          // Coarse sand bits
          texCtx.fillStyle = `rgba(255, 235, 210, ${Math.random() * 0.45})`;
        }

        texCtx.beginPath();
        texCtx.arc(x, y, radius, 0, Math.PI * 2);
        texCtx.fill();
      }

      // Linear wire-cut markings
      texCtx.strokeStyle = "rgba(15, 3, 0, 0.55)";
      texCtx.lineWidth = 2.2;
      for (let i = 0; i < 70; i++) {
        const y = Math.random() * 512;
        texCtx.beginPath();
        texCtx.moveTo(0, y);
        texCtx.lineTo(512, y + (Math.random() * 40 - 20));
        texCtx.stroke();
      }

      return new THREE.CanvasTexture(texCanvas);
    };

    const brickTexture = createBrickTexture();
    brickTexture.wrapS = THREE.RepeatWrapping;
    brickTexture.wrapT = THREE.RepeatWrapping;
    brickTexture.repeat.set(1.5, 1.5);

    // 4. Custom Extrude Geometry (Rounded Corners + Three Holes)
    const width = 4.8;
    const height = 2.4;
    const radius = 0.15; 

    const shape = new THREE.Shape();
    const x = -width / 2;
    const y = -height / 2;

    shape.moveTo(x + radius, y);
    shape.lineTo(x + width - radius, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + radius);
    shape.lineTo(x + width, y + height - radius);
    shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    shape.lineTo(x + radius, y + height);
    shape.quadraticCurveTo(x, y + height, x, y + height - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);

    // Add three circular holes in the middle
    const holeRadius = 0.38;
    const holeSpacing = 1.35;

    const hole1 = new THREE.Path();
    hole1.absarc(-holeSpacing, 0, holeRadius, 0, Math.PI * 2, true);
    shape.holes.push(hole1);

    const hole2 = new THREE.Path();
    hole2.absarc(0, 0, holeRadius, 0, Math.PI * 2, true);
    shape.holes.push(hole2);

    const hole3 = new THREE.Path();
    shape.holes.push(hole3);
    hole3.absarc(holeSpacing, 0, holeRadius, 0, Math.PI * 2, true);

    // Extrude Settings
    const extrudeSettings = {
      depth: 1.32,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.04, 
      bevelThickness: 0.04,
      curveSegments: 24,
    };

    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center();

    // Displace extruded vertices slightly for organic clay roughness (increased noise to 0.035)
    const position = geometry.attributes.position;
    const vertex = new THREE.Vector3();
    for (let i = 0; i < position.count; i++) {
      vertex.fromBufferAttribute(position, i);
      const noise = (Math.random() - 0.5) * 0.035;
      position.setXYZ(i, vertex.x + noise, vertex.y + noise, vertex.z + noise);
    }
    geometry.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({
      map: brickTexture,
      bumpMap: brickTexture,
      bumpScale: 0.55, 
      roughness: 0.95,
      metalness: 0.02,
    });

    const brickMesh = new THREE.Mesh(geometry, material);
    brickMesh.castShadow = true;
    brickMesh.receiveShadow = true;
    scene.add(brickMesh);

    // 5. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const spotlight = new THREE.SpotLight(0xfff2e0, spotlightIntensity * 1.5);
    spotlight.position.set(2, 9, 5);
    spotlight.angle = Math.PI / 4;
    spotlight.penumbra = 0.9;
    spotlight.castShadow = true;
    spotlight.shadow.mapSize.width = 1024;
    spotlight.shadow.mapSize.height = 1024;
    scene.add(spotlight);

    // Warm under rim light
    const rimLight = new THREE.DirectionalLight(glowColor, 6.5);
    rimLight.position.set(-1, -7, -3);
    scene.add(rimLight);

    // 6. Interactive steer, rotation and scroll tracker variables
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollOffset = 0;
    let clock = new THREE.Clock();
    
    let rotXAccum = 0.5;
    let rotYAccum = 0.7;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const clientX = event.clientX - rect.left;
      const clientY = event.clientY - rect.top;
      mouse.targetX = (clientX / rect.width) * 2 - 1;
      mouse.targetY = -(clientY / rect.height) * 2 + 1;
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY;
    };

    container.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    const handleMouseLeave = () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
    };
    container.addEventListener("mouseleave", handleMouseLeave);

    // 7. Render Animation Loop
    let reqId;
    const animate = () => {
      reqId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Mouse easing
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Mouse translations (move left, right, up, down)
      // Combines float wave y-drift with mouse client-Y shift
      brickMesh.position.x = mouse.x * 2.2;
      brickMesh.position.y = (float ? Math.sin(elapsedTime * 0.7) * 0.18 : 0) + mouse.y * 1.6;

      // Continuous rolling rotation
      rotXAccum += 0.0045;
      rotYAccum += 0.0075;

      // Blended rotation: combines auto spin + mouse tilt + scroll sync rotation
      brickMesh.rotation.x = rotXAccum - mouse.y * 0.6 + scrollOffset * 0.0025;
      brickMesh.rotation.y = rotYAccum + mouse.x * 0.8 + scrollOffset * 0.0035;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(reqId);
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      brickTexture.dispose();
      renderer.dispose();
    };
  }, [float, spotlightIntensity, glowColor]);

  return <div ref={mountRef} className={`w-full h-full relative ${className}`} />;
}
