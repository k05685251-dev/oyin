
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import "./App.css";

export default function App() {
  const mountRef = useRef(null);
  const gameRef = useRef(null);

  const [status, setStatus] = useState("menu");
  const [speed, setSpeed] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() =>
    Number(localStorage.getItem("streetBest") || 0)
  );

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#91b9d5");
    scene.fog = new THREE.Fog("#91b9d5", 35, 150);

    const camera = new THREE.PerspectiveCamera(
      65,
      container.clientWidth / container.clientHeight,
      0.1,
      300
    );

    camera.position.set(0, 5.2, 10.5);
    camera.lookAt(0, 1, -5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance"
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.HemisphereLight(
      0xffffff,
      0x526344,
      2
    );
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffffff, 3);
    sun.position.set(-10, 20, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);

    // Materials
    const asphaltMat = new THREE.MeshStandardMaterial({
      color: "#30343b",
      roughness: 0.95
    });

    const grassMat = new THREE.MeshStandardMaterial({
      color: "#426d3a",
      roughness: 1
    });

    const whiteMat = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      roughness: 0.7
    });

    const blackMat = new THREE.MeshStandardMaterial({
      color: "#090b10",
      roughness: 0.8
    });

    // Ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 300),
      grassMat
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.12, -80);
    ground.receiveShadow = true;
    scene.add(ground);

    // Road
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 300),
      asphaltMat
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, -0.05, -80);
    road.receiveShadow = true;
    scene.add(road);

    // Road edges
    const edgeMat = new THREE.MeshStandardMaterial({
      color: "#e7e7e7"
    });

    [-6, 6].forEach((x) => {
      const edge = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.04, 300),
        edgeMat
      );
      edge.position.set(x, 0.02, -80);
      scene.add(edge);
    });

    // Road lane markings
    const roadLines = [];

    for (let i = 0; i < 35; i++) {
      for (const x of [-2, 2]) {
        const line = new THREE.Mesh(
          new THREE.BoxGeometry(0.09, 0.025, 3),
          whiteMat
        );
        line.position.set(x, 0.02, -i * 8);
        scene.add(line);
        roadLines.push(line);
      }
    }

    // Car builder
    function createCar(color = "#147bff", isPlayer = false) {
      const car = new THREE.Group();

      const bodyMat = new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.65,
        roughness: 0.27,
        clearcoat: 1,
        clearcoatRoughness: 0.1
      });

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: "#101d2c",
        metalness: 0.5,
        roughness: 0.12,
        transparent: true,
        opacity: 0.88
      });

      // Main body
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(2, 0.65, 4.2),
        bodyMat
      );
      body.position.y = 0.8;
      body.castShadow = true;
      car.add(body);

      // Front hood
      const hood = new THREE.Mesh(
        new THREE.BoxGeometry(1.85, 0.23, 1.25),
        bodyMat
      );
      hood.position.set(0, 1.15, -1.35);
      car.add(hood);

      // Cabin
      const cabin = new THREE.Mesh(
        new THREE.BoxGeometry(1.55, 0.8, 1.9),
        glassMat
      );
      cabin.position.set(0, 1.42, 0.15);
      cabin.castShadow = true;
      car.add(cabin);

      // Roof
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(1.48, 0.12, 1.35),
        bodyMat
      );
      roof.position.set(0, 1.85, 0.2);
      car.add(roof);

      // Front windshield
      const windshield = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.55, 0.06),
        glassMat
      );
      windshield.position.set(0, 1.43, -0.83);
      windshield.rotation.x = -0.2;
      car.add(windshield);

      // Rear windshield
      const rearGlass = new THREE.Mesh(
        new THREE.BoxGeometry(1.45, 0.48, 0.06),
        glassMat
      );
      rearGlass.position.set(0, 1.43, 1.12);
      rearGlass.rotation.x = 0.2;
      car.add(rearGlass);

      // Wheels
      const wheels = [];

      for (const x of [-1.02, 1.02]) {
        for (const z of [-1.35, 1.35]) {
          const wheel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.42, 0.42, 0.24, 24),
            blackMat
          );
          wheel.rotation.z = Math.PI / 2;
          wheel.position.set(x, 0.45, z);
          wheel.castShadow = true;
          car.add(wheel);
          wheels.push(wheel);

          const rim = new THREE.Mesh(
            new THREE.CylinderGeometry(0.22, 0.22, 0.25, 16),
            new THREE.MeshStandardMaterial({
              color: "#aeb9c8",
              metalness: 0.85,
              roughness: 0.2
            })
          );
          rim.rotation.z = Math.PI / 2;
          rim.position.copy(wheel.position);
          car.add(rim);
        }
      }

      // Headlights
      const lightMat = new THREE.MeshBasicMaterial({
        color: "#fff3b0"
      });

      [-0.68, 0.68].forEach((x) => {
        const light = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.16, 0.08),
          isPlayer ? lightMat : new THREE.MeshBasicMaterial({ color: "#ff4545" })
        );

        light.position.set(x, 0.92, -2.12);
        car.add(light);
      });

      // Rear lights
      [-0.68, 0.68].forEach((x) => {
        const light = new THREE.Mesh(
          new THREE.BoxGeometry(0.35, 0.15, 0.08),
          new THREE.MeshBasicMaterial({ color: "#ff1717" })
        );
        light.position.set(x, 0.92, 2.12);
        car.add(light);
      });

      car.userData.wheels = wheels;
      return car;
    }

    // Player vehicle
    const player = createCar("#e0a51b", true);
    player.position.set(0, 0, 3);
    scene.add(player);

    // Roadside trees
    const trees = [];

    function createTree(x, z) {
      const tree = new THREE.Group();

      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.2, 1.5, 8),
        new THREE.MeshStandardMaterial({ color: "#60432c" })
      );
      trunk.position.y = 0.75;
      tree.add(trunk);

      const leaves = new THREE.Mesh(
        new THREE.ConeGeometry(1.15, 2.7, 8),
        new THREE.MeshStandardMaterial({
          color: "#174c2a",
          roughness: 1
        })
      );
      leaves.position.y = 2.6;
      leaves.castShadow = true;
      tree.add(leaves);

      tree.position.set(x, 0, z);
      scene.add(tree);
      trees.push(tree);
    }

    for (let i = 0; i < 24; i++) {
      createTree(-10 - Math.random() * 5, -i * 13);
      createTree(10 + Math.random() * 5, -i * 13);
    }

    // Traffic
    const traffic = [];
    const trafficColors = ["#e83d3d", "#e7e7e7", "#2464bc", "#171b25", "#37a86b"];

    function addTraffic() {
      const color = trafficColors[
        Math.floor(Math.random() * trafficColors.length)
      ];

      const car = createCar(color);
      const lane = Math.floor(Math.random() * 3) - 1;

      car.position.set(lane * 3.5, 0, -90);
      car.rotation.y = 0;

      scene.add(car);
      traffic.push({
        mesh: car,
        lane,
        z: -90,
        speed: 0.6 + Math.random() * 0.6
      });
    }

    const game = {
      running: false,
      speed: 0,
      targetSpeed: 0,
      lane: 0,
      steer: 0,
      score: 0,
      spawn: 0,
      last: 0,
      traffic,
      scene,
      camera,
      renderer,
      player,
      lines: roadLines,
      trees
    };

    gameRef.current = game;

    let animationId;

    const animate = (time) => {
      animationId = requestAnimationFrame(animate);

      if (!game.running) {
        renderer.render(scene, camera);
        return;
      }

      const delta = Math.min((time - (game.last || time)) / 16.67, 2);
      game.last = time;

      // Smooth acceleration
      game.speed += (game.targetSpeed - game.speed) * 0.018 * delta;

      // Move player smoothly between lanes
      const targetX = game.lane * 3.5;
      player.position.x += (targetX - player.position.x) * 0.09 * delta;

      game.steer += (Math.sign(targetX - player.position.x) - game.steer) * 0.12 * delta;
      player.rotation.z = -game.steer * 0.12;

      // Wheel rotation
      player.userData.wheels.forEach((wheel) => {
        wheel.rotation.x += game.speed * 0.015 * delta;
      });

      // Road lines move toward camera
      game.lines.forEach((line) => {
        line.position.z += game.speed * delta * 0.45;
        if (line.position.z > 9) {
          line.position.z -= 280;
        }
      });

      // Trees movement
      game.trees.forEach((tree) => {
        tree.position.z += game.speed * delta * 0.45;
        if (tree.position.z > 15) {
          tree.position.z = -280;
        }
      });

      // Traffic movement
      game.spawn += delta;

      if (game.spawn > 95 && game.traffic.length < 6) {
        addTraffic();
        game.spawn = 0;
      }

      for (let i = game.traffic.length - 1; i >= 0; i--) {
        const enemy = game.traffic[i];

        enemy.z += (game.speed - enemy.speed) * delta * 0.3;
        enemy.mesh.position.z = enemy.z;

        enemy.mesh.userData.wheels.forEach((wheel) => {
          wheel.rotation.x += 0.03 * delta;
        });

        // Collision
        const distanceX = Math.abs(player.position.x - enemy.mesh.position.x);
        const distanceZ = Math.abs(player.position.z - enemy.z);

        if (distanceX < 1.65 && distanceZ < 3.1) {
          game.running = false;
          setStatus("over");
        }

        if (enemy.z > 15) {
          scene.remove(enemy.mesh);
          game.traffic.splice(i, 1);
          game.score += 100;
          setScore(game.score);
        }
      }

      // Camera follow
      camera.position.x += (player.position.x * 0.45 - camera.position.x) * 0.035 * delta;
      camera.lookAt(player.position.x * 0.3, 1.1, -7);

      game.score += game.speed * delta * 0.05;
      setScore(Math.floor(game.score));
      setSpeed(Math.round(game.speed * 22));

      renderer.render(scene, camera);
    };

    animate(0);

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);

      game.running = false;
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
    };
  }, []);

  const startGame = () => {
    const game = gameRef.current;
    if (!game) return;

    game.traffic.forEach((enemy) => {
      game.scene.remove(enemy.mesh);
    });

    game.traffic.length = 0;
    game.speed = 0;
    game.targetSpeed = 0;
    game.lane = 0;
    game.steer = 0;
    game.score = 0;
    game.spawn = 0;
    game.last = 0;
    game.player.position.set(0, 0, 3);
    game.player.rotation.z = 0;
    game.running = true;

    setScore(0);
    setSpeed(0);
    setStatus("playing");
  };

  const pauseGame = () => {
    const game = gameRef.current;
    if (!game) return;

    game.running = !game.running;
    setStatus(game.running ? "playing" : "paused");
  };

  const move = (direction) => {
    const game = gameRef.current;
    if (!game || !game.running) return;

    game.lane = THREE.MathUtils.clamp(game.lane + direction, -1, 1);
  };

  const accelerate = (value) => {
    const game = gameRef.current;
    if (game && game.running) {
      game.targetSpeed = value ? 1.8 : 0.75;
    }
  };

  useEffect(() => {
    const keyDown = (e) => {
      if (e.repeat) return;

      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") move(-1);
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") move(1);
      if (e.key === "ArrowUp" || e.key === "w") accelerate(true);
      if (e.key === "ArrowDown" || e.key === "s") accelerate(false);
      if (e.key === "Escape") pauseGame();
    };

    const keyUp = (e) => {
      if (
        e.key === "ArrowUp" ||
        e.key === "w" ||
        e.key === "ArrowDown" ||
        e.key === "s"
      ) {
        accelerate(false);
      }
    };

    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);

    return () => {
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
    };
  });

  useEffect(() => {
    if (status === "over") {
      const newBest = Math.max(best, score);
      setBest(newBest);
      localStorage.setItem("streetBest", String(newBest));
    }
  }, [status]);

  return (
    <div className="racing-game">
      <header className="topbar">
        <div className="brand">
          STREET<span>RACING</span>
          <small> X EDITION</small>
        </div>
        <div className="online-status">
          <span></span> ARCADE MODE
        </div>
      </header>

      <main className="game-layout">
        <div className="dashboard">
          <div className="dash-card">
            <small>SPEED</small>
            <strong>{speed}<small> KM/H</small></strong>
          </div>
          <div className="dash-card">
            <small>DISTANCE</small>
            <strong>{Math.floor(score)}<small> M</small></strong>
          </div>
          <div className="dash-card">
            <small>BEST RECORD</small>
            <strong>{best}<small> M</small></strong>
          </div>
        </div>

        <div className="game-frame">
          <div className="game-scene" ref={mountRef}></div>

          {status !== "playing" && (
            <div className="game-screen">
              <div className="game-modal">
                <div className="modal-tag">STREET RACING X</div>
                <h1>
                  {status === "menu" && <>READY TO<br /><span>DRIVE?</span></>}
                  {status === "paused" && <>GAME<br /><span>PAUSED</span></>}
                  {status === "over" && <>RACE<br /><span>OVER</span></>}
                </h1>
                <p>
                  {status === "menu"
                    ? "Experience the road. Own the streets."
                    : status === "paused"
                    ? "Take a breath. Your car is waiting."
                    : `Your final distance: ${Math.floor(score)} meters`}
                </p>
                <button className="play-button" onClick={startGame}>
                  {status === "over" ? "RACE AGAIN  ↗" : status === "paused" ? "RESTART RACE  ↗" : "START ENGINE  ↗"}
                </button>
              </div>
            </div>
          )}

          {status === "playing" && (
            <button className="pause-button" onClick={pauseGame}>
              Ⅱ
            </button>
          )}
        </div>

        <div className="control-panel">
          <div className="steering-controls">
            <button onClick={() => move(-1)}>‹</button>
            <span>STEERING</span>
            <button onClick={() => move(1)}>›</button>
          </div>

          <div className="pedals">
            <button
              className="brake"
              onPointerDown={() => accelerate(false)}
            >
              BRAKE
            </button>
            <button
              className="gas"
              onPointerDown={() => accelerate(true)}
              onPointerUp={() => accelerate(false)}
              onPointerLeave={() => accelerate(false)}
              onPointerCancel={() => accelerate(false)}
            >
              ACCELERATE
            </button>
          </div>
        </div>

        <div className="keyboard-hint">
          <span>← →</span> STEER
          <span>↑</span> ACCELERATE
          <span>ESC</span> PAUSE
        </div>
      </main>

      <footer className="game-footer">
        <span>STREET RACING X</span>
        <span>DRIVE YOUR OWN STORY.</span>
        <span>2026 EDITION</span>
      </footer>
    </div>
  );
}
