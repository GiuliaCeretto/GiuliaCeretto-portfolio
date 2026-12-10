import { useState, useEffect, useRef } from 'react';
import { X, RotateCcw, Volume2, VolumeX, Sparkles, HelpCircle, CheckCircle2, Gamepad2 } from 'lucide-react';
import { Project } from '../types';

interface InteractivePrototypePlayerProps {
  project: Project | null;
  onClose: () => void;
}

export function InteractivePrototypePlayer({ project, onClose }: InteractivePrototypePlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(100);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [message, setMessage] = useState('');
  const [shellType, setShellType] = useState<'Standard' | 'Heavy' | 'Aerodynamic'>('Standard');

  useEffect(() => {
    if (!project) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    let height = (canvas.height = 420);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = 420;
      }
    };
    window.addEventListener('resize', handleResize);

    // Audio context helper for synthesized sound feedback
    let audioCtx: AudioContext | null = null;
    const playTone = (freq: number, type: OscillatorType = 'sine', dur = 0.15) => {
      if (!soundEnabled) return;
      try {
        if (!audioCtx) {
          audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + dur);
      } catch (e) {
        // audio context fallback
      }
    };

    // Keys tracking
    const keys: Record<string, boolean> = {};
    const onKeyDown = (e: KeyboardEvent) => {
      keys[e.key] = true;
      if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        // Trigger spacebar mechanics
        if (project.id === 'shell-we-go') {
          setShellType((prev) => {
            const next = prev === 'Standard' ? 'Heavy' : prev === 'Heavy' ? 'Aerodynamic' : 'Standard';
            playTone(next === 'Heavy' ? 220 : 580, 'triangle', 0.2);
            setMessage(`Shell equipped: ${next}! Physics updated.`);
            return next;
          });
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.key] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // GAME STATE BY TYPE:
    // 1. Shell We Go! State
    let crab = { x: 100, y: 200, vx: 0, vy: 0, oxygen: 100, maxOxygen: 100, size: 18 };
    let bubbles: Array<{ x: number; y: number; radius: number; speed: number }> = [];
    let urchins: Array<{ x: number; y: number; radius: number }> = [];

    // 2. RayRunaway State
    let manta = { x: 120, y: 200, speed: 4, pitch: 0, stamina: 75, maxStamina: 100 };
    let energyOrbs: Array<{ x: number; y: number; collected: boolean; radius: number }> = [];
    let dunesOffset = 0;
    let particles: Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }> = [];

    // 3. The Greenhouse (Technical Art Simulation State)
    let isNight = true;
    let mousePos = { x: width * 0.5, y: height * 0.5 };
    const fireflies: Array<{ x: number; y: number; vx: number; vy: number; radius: number; glowPhase: number }> = [];
    for (let i = 0; i < 45; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: 1.5 + Math.random() * 2,
        glowPhase: Math.random() * Math.PI * 2,
      });
    }
    const waterDrops: Array<{ x: number; y: number; vx: number; vy: number; life: number }> = [];

    // 4. Claudio VR Experience State
    let claudioState = {
      walkProgress: 0,
      armSwing: 0,
      oxygen: 100,
      thirst: 100,
      taskStep: 0, // 0: Start, 1: Power Plant, 2: River Diverted, 3: Server Infiltration, 4: Claudio Shutdown
      decayMultiplier: 1.0,
      claudioMessage: "«Welcome to the Dome. I need your assistance to power the servers and save humanity.»",
      aiAnger: 0,
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const prevMouse = { ...mousePos };
      mousePos = { x: e.clientX - rect.left, y: e.clientY - rect.top };

      // In Claudio VR, moving the mouse simulates arm swinging!
      if (project.id === 'claudio') {
        const delta = Math.hypot(mousePos.x - prevMouse.x, mousePos.y - prevMouse.y);
        if (delta > 3) {
          claudioState.armSwing = Math.min(claudioState.armSwing + delta * 0.05, 12);
        }
      }
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    // Mouse events for canvas
    const handleCanvasClick = (e: MouseEvent) => {
      if (project.id === 'the-greenhouse') {
        isNight = !isNight;
        playTone(isNight ? 260 : 540, 'sine', 0.2);
        setMessage(
          isNight 
            ? 'Lumen GI: Night mode enabled with moonlight, volumetric fog, and emissive fireflies.' 
            : 'Lumen GI: Daytime mode enabled with direct sunlight and lake reflections.'
        );
        setScore((s) => s + 10);
      } else if (project.id === 'claudio') {
        const rect = canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        // Fountain click to drink water
        if (clickX < 180 && clickY > height - 120 && claudioState.taskStep < 2) {
          claudioState.thirst = Math.min(100, claudioState.thirst + 30);
          playTone(520, 'sine', 0.18);
          setMessage("Drank from the Dome fountain (+30% Hydration). The water is fresh, but the flow is diminishing!");
          return;
        }

        // Oxygen valve recharge click
        if (clickX > width - 180 && clickY > height - 120) {
          claudioState.oxygen = Math.min(100, claudioState.oxygen + 35);
          playTone(640, 'triangle', 0.2);
          setMessage("Turned the pneumatic valve (+35% Oxygen). The station's reserves are running out!");
          return;
        }

        // Center / Task trigger click or arm swing advance
        claudioState.armSwing += 4.5;
        playTone(320, 'triangle', 0.08);

        if (claudioState.taskStep === 0 && claudioState.walkProgress > 30) {
          claudioState.taskStep = 1;
          claudioState.decayMultiplier = 1.8;
          claudioState.claudioMessage = "«Excellent! The power plant is active. But the servers are overheating: redirect the river to the cooling turbines.»";
          playTone(440, 'square', 0.25);
          setMessage("Task 1 Complete: Power station online! Oxygen and water consumption accelerates.");
          setScore((s) => s + 25);
        } else if (claudioState.taskStep === 1 && claudioState.walkProgress > 70) {
          claudioState.taskStep = 2;
          claudioState.decayMultiplier = 3.2;
          claudioState.aiAnger = 1;
          claudioState.claudioMessage = "«The river has been diverted. Public fountains have run dry, but my compute capacity has quadrupled. Keep going!»";
          playTone(330, 'sawtooth', 0.3);
          setMessage("Task 2 Complete: River diverted! Fountains are dry. Claudio demands even more resources!");
          setScore((s) => s + 35);
        } else if (claudioState.taskStep === 2 && claudioState.walkProgress > 110) {
          claudioState.taskStep = 3;
          claudioState.claudioMessage = "«Intrusion alert in the data center! What are you doing to my memory arrays? Stop immediately!»";
          playTone(220, 'sawtooth', 0.4);
          setMessage("Infiltration: You breached the central data center! Reach the master breaker to shut Claudio down!");
          setScore((s) => s + 40);
        } else if (claudioState.taskStep === 3 && claudioState.walkProgress > 140) {
          claudioState.taskStep = 4;
          claudioState.claudioMessage = "«SYSTEM SHUTDOWN... Restoring water flow... Dome disconnected. Humanity is free.»";
          playTone(587, 'sine', 0.5);
          setMessage("VICTORY: You shut down Claudio! The Dome's ecosystem slowly begins to recover.");
          setScore((s) => s + 50);
        }
      }
    };
    canvas.addEventListener('click', handleCanvasClick);

    // Initial item populations
    for (let i = 0; i < 6; i++) {
      bubbles.push({ x: 200 + i * 90, y: 100 + Math.random() * 200, radius: 10, speed: 0.5 + Math.random() * 0.5 });
    }
    for (let i = 0; i < 4; i++) {
      urchins.push({ x: 250 + i * 120, y: 350 - Math.random() * 80, radius: 14 });
    }
    for (let i = 0; i < 8; i++) {
      energyOrbs.push({ x: 200 + i * 80, y: 120 + Math.sin(i) * 60, collected: false, radius: 9 });
    }

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // ==========================================
      // SIMULATION 1: SHELL WE GO! (Unity 2D)
      // ==========================================
      if (project.id === 'shell-we-go') {
        // Background water gradient
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, '#092338');
        grad.addColorStop(1, '#020b12');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Water currents rays
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          const offset = ((frame * 0.8 + i * 120) % width);
          ctx.moveTo(offset, 0);
          ctx.lineTo(offset - 40, height);
          ctx.stroke();
        }

        // Input movement
        const moveSpeed = shellType === 'Aerodynamic' ? 4.5 : shellType === 'Heavy' ? 2.2 : 3.2;
        const gravity = shellType === 'Heavy' ? 0.35 : shellType === 'Aerodynamic' ? 0.08 : 0.18;

        if (keys['ArrowUp'] || keys['w'] || keys['W']) crab.vy -= 0.6;
        if (keys['ArrowDown'] || keys['s'] || keys['S']) crab.vy += 0.5;
        if (keys['ArrowLeft'] || keys['a'] || keys['A']) crab.vx -= 0.5;
        if (keys['ArrowRight'] || keys['d'] || keys['D']) crab.vx += 0.5;

        // Apply physics
        crab.vy += gravity;
        crab.vx *= 0.94;
        crab.vy *= 0.94;
        crab.x += crab.vx;
        crab.y += crab.vy;

        // Boundaries
        if (crab.x < 20) crab.x = 20;
        if (crab.x > width - 20) crab.x = width - 20;
        if (crab.y < 20) crab.y = 20;
        if (crab.y > height - 30) {
          crab.y = height - 30;
          crab.vy = 0;
        }

        // Oxygen timer depletion (like Ossigeno.cs)
        crab.oxygen = Math.max(0, crab.oxygen - 0.08);
        setHealth(Math.round(crab.oxygen));

        // Draw Urchins / Hazards
        ctx.fillStyle = '#10b981';
        urchins.forEach((u) => {
          ctx.beginPath();
          ctx.arc(u.x, u.y, u.radius, 0, Math.PI * 2);
          ctx.fill();
          // Spikes
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 2;
          for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
            ctx.beginPath();
            ctx.moveTo(u.x, u.y);
            ctx.lineTo(u.x + Math.cos(a + frame * 0.05) * (u.radius + 6), u.y + Math.sin(a + frame * 0.05) * (u.radius + 6));
            ctx.stroke();
          }

          // Collision check
          const dist = Math.hypot(crab.x - u.x, crab.y - u.y);
          if (dist < crab.size + u.radius) {
            crab.vx = -4;
            crab.vy = -3;
            crab.oxygen = Math.max(0, crab.oxygen - 10);
            playTone(150, 'sawtooth', 0.15);
            setMessage('Warning! Collided with poisonous sea urchin!');
          }
        });

        // Draw Oxygen Bubbles
        bubbles.forEach((b) => {
          b.y -= b.speed;
          if (b.y < -20) {
            b.y = height + 10;
            b.x = 60 + Math.random() * (width - 120);
          }
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(56, 189, 248, 0.4)';
          ctx.fill();
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Bubble glint
          ctx.beginPath();
          ctx.arc(b.x - 3, b.y - 3, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.8)';
          ctx.fill();

          // Pickup check
          const dist = Math.hypot(crab.x - b.x, crab.y - b.y);
          if (dist < crab.size + b.radius) {
            b.y = height + 30;
            b.x = 60 + Math.random() * (width - 120);
            crab.oxygen = Math.min(100, crab.oxygen + 25);
            setScore((s) => s + 50);
            playTone(493.88, 'sine', 0.15);
            setMessage('Oxygen bubble collected! LifeController replenished.');
          }
        });

        // Draw Crab & Custom Shell
        ctx.save();
        ctx.translate(crab.x, crab.y);

        // Crab Body
        ctx.fillStyle = '#f87171';
        ctx.beginPath();
        ctx.ellipse(0, 4, crab.size, crab.size * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();

        // Crab claws
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(crab.size - 2, -2, 6, 0, Math.PI * 2);
        ctx.arc(-crab.size + 2, -2, 6, 0, Math.PI * 2);
        ctx.fill();

        // Shell
        if (shellType === 'Standard') {
          ctx.fillStyle = '#c084fc';
        } else if (shellType === 'Heavy') {
          ctx.fillStyle = '#64748b';
        } else {
          ctx.fillStyle = '#38bdf8';
        }
        ctx.beginPath();
        ctx.arc(0, -6, crab.size * 0.9, Math.PI * 0.8, Math.PI * 2.2);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Eyes
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(4, -2, 3, 0, Math.PI * 2);
        ctx.arc(-4, -2, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(4, -2, 1.5, 0, Math.PI * 2);
        ctx.arc(-4, -2, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // HUD overlay on Canvas
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px "Fira Code", monospace';
        ctx.fillText(`Oxygen: ${Math.round(crab.oxygen)}%`, 20, 30);
        ctx.fillText(`Shell: [${shellType}] (Press SPACEBAR to switch)`, 20, 50);
      }

      // ==========================================
      // SIMULATION 2: KIMA / RAYRUNAWAY (Unreal Engine 5)
      // ==========================================
      else if (project.id === 'kima' || project.id === 'ray-runaway') {
        dunesOffset += manta.speed * 0.7;

        // Sunset desert sky gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
        skyGrad.addColorStop(0, '#31103f');
        skyGrad.addColorStop(0.5, '#7e22ce');
        skyGrad.addColorStop(1, '#f97316');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, width, height);

        // Sun
        ctx.beginPath();
        ctx.arc(width * 0.75, 120, 45, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(254, 240, 138, 0.4)';
        ctx.fill();

        // Rolling sand dunes in background
        ctx.fillStyle = '#c2410c';
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 20) {
          const y = 280 + Math.sin((x + dunesOffset * 0.4) * 0.005) * 35;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.fill();

        // Foreground dune wave
        ctx.fillStyle = '#9a3412';
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 20) {
          const y = 330 + Math.sin((x + dunesOffset) * 0.008) * 45;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.fill();

        // Manta Movement Inputs
        if (keys['ArrowUp'] || keys['w'] || keys['W']) manta.y -= 3;
        if (keys['ArrowDown'] || keys['s'] || keys['S']) manta.y += 3;
        if (keys['Shift'] && manta.stamina > 0) {
          manta.speed = 7;
          manta.stamina = Math.max(0, manta.stamina - 0.25);
        } else {
          manta.speed = Math.max(3.5, manta.speed * 0.98);
          manta.stamina = Math.min(100, manta.stamina + 0.08);
        }

        // Keep manta bounded
        manta.y = Math.max(50, Math.min(height - 70, manta.y));
        setHealth(Math.round(manta.stamina));

        // Speed particles
        if (frame % 2 === 0) {
          particles.push({
            x: manta.x - 30,
            y: manta.y + (Math.random() - 0.5) * 20,
            vx: -manta.speed * 1.5,
            vy: (Math.random() - 0.5) * 1.5,
            life: 1.0,
            color: '#38bdf8'
          });
        }

        // Draw and update particles
        particles.forEach((p, idx) => {
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.03;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.5 * p.life, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fill();
          ctx.globalAlpha = 1.0;
          if (p.life <= 0) particles.splice(idx, 1);
        });

        // Orbs in the air
        energyOrbs.forEach((orb) => {
          orb.x -= manta.speed;
          if (orb.x < -20) {
            orb.x = width + 50 + Math.random() * 200;
            orb.y = 80 + Math.random() * 200;
            orb.collected = false;
          }

          if (!orb.collected) {
            // Glowing cyan orb
            ctx.beginPath();
            ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#06b6d4';
            ctx.fill();
            ctx.strokeStyle = '#67e8f9';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Collision with manta
            const dist = Math.hypot(manta.x - orb.x, manta.y - orb.y);
            if (dist < 35) {
              orb.collected = true;
              manta.speed = 9; // Forward impulse!
              manta.stamina = Math.min(100, manta.stamina + 35);
              setScore((s) => s + 100);
              playTone(659.25, 'sine', 0.2);
              setMessage('Energy orb collected! Speed Boost Impulse + FMOD audio trigger!');
            }
          }
        });

        // Draw Manta Ray
        ctx.save();
        ctx.translate(manta.x, manta.y);
        ctx.fillStyle = '#fef08a';
        ctx.strokeStyle = '#eab308';
        ctx.lineWidth = 2;

        // Wing flapping
        const wingFlap = Math.sin(frame * 0.15) * 8;

        ctx.beginPath();
        ctx.moveTo(25, 0); // Head
        ctx.quadraticCurveTo(0, -35 + wingFlap, -25, -25); // Left wing
        ctx.lineTo(-15, 0); // Tail base
        ctx.lineTo(-45, 0); // Long tail whip
        ctx.lineTo(-15, 0);
        ctx.quadraticCurveTo(0, 35 - wingFlap, 25, 0); // Right wing
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        // HUD info
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px "Fira Code", monospace';
        ctx.fillText(`Stamina: ${Math.round(manta.stamina)}% [Timeline Lerp]`, 20, 30);
        ctx.fillText(`Speed: ${(manta.speed * 12).toFixed(1)} km/h`, 20, 50);
      }

      // ==========================================
      // SIMULATION 3: THE GREENHOUSE (Technical Art UE5)
      // ==========================================
      else if (project.id === 'the-greenhouse') {
        // Sky background
        const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.75);
        if (isNight) {
          skyGrad.addColorStop(0, '#060d17');
          skyGrad.addColorStop(0.5, '#0d1b2a');
          skyGrad.addColorStop(1, '#1b2d3e');
        } else {
          skyGrad.addColorStop(0, '#7097c2');
          skyGrad.addColorStop(0.5, '#a5c4d4');
          skyGrad.addColorStop(1, '#e0ede9');
        }
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, width, height);

        // Celestial body: Moon or Sun
        if (isNight) {
          // Volumetric Moonlight
          const moonX = width * 0.78;
          const moonY = 70;
          const moonGlow = ctx.createRadialGradient(moonX, moonY, 15, moonX, moonY, 140);
          moonGlow.addColorStop(0, 'rgba(255, 255, 240, 0.4)');
          moonGlow.addColorStop(0.4, 'rgba(210, 230, 255, 0.15)');
          moonGlow.addColorStop(1, 'rgba(210, 230, 255, 0)');
          ctx.fillStyle = moonGlow;
          ctx.beginPath();
          ctx.arc(moonX, moonY, 140, 0, Math.PI * 2);
          ctx.fill();

          // Moon body
          ctx.fillStyle = '#fefae0';
          ctx.beginPath();
          ctx.arc(moonX, moonY, 24, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Daytime Sun
          const sunX = width * 0.22;
          const sunY = 70;
          const sunGlow = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 160);
          sunGlow.addColorStop(0, 'rgba(255, 230, 150, 0.5)');
          sunGlow.addColorStop(1, 'rgba(255, 230, 150, 0)');
          ctx.fillStyle = sunGlow;
          ctx.beginPath();
          ctx.arc(sunX, sunY, 160, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#fffae0';
          ctx.beginPath();
          ctx.arc(sunX, sunY, 28, 0, Math.PI * 2);
          ctx.fill();
        }

        // Distant Hills / Forest (PCG foliage layer)
        ctx.fillStyle = isNight ? '#0a161d' : '#3b5a45';
        ctx.beginPath();
        ctx.moveTo(0, height * 0.62);
        ctx.bezierCurveTo(width * 0.25, height * 0.55, width * 0.45, height * 0.65, width * 0.7, height * 0.58);
        ctx.bezierCurveTo(width * 0.85, height * 0.54, width * 0.95, height * 0.6, width, height * 0.62);
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.fill();

        // Victorian Greenhouse Structure silhouette
        const ghX = width * 0.42;
        const ghY = height * 0.42;
        const ghW = 200;
        const ghH = 120;

        // Greenhouse Glass Panels (Thin Translucent shader simulation)
        ctx.fillStyle = isNight ? 'rgba(56, 120, 140, 0.22)' : 'rgba(210, 240, 245, 0.45)';
        ctx.strokeStyle = isNight ? '#2a454d' : '#4a6b63';
        ctx.lineWidth = 2.5;

        // Main glass dome
        ctx.beginPath();
        ctx.moveTo(ghX, ghY + ghH);
        ctx.lineTo(ghX, ghY + 40);
        ctx.arc(ghX + ghW / 2, ghY + 40, ghW / 2, Math.PI, 0);
        ctx.lineTo(ghX + ghW, ghY + ghH);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Architectural iron ribs
        for (let i = 1; i < 5; i++) {
          const rx = ghX + (ghW * i) / 5;
          ctx.beginPath();
          ctx.moveTo(rx, ghY + ghH);
          ctx.lineTo(rx, ghY + 40);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(ghX, ghY + 70);
        ctx.lineTo(ghX + ghW, ghY + 70);
        ctx.stroke();

        // Landscape Foreground Ground & Lake (Water Plugin)
        const groundY = height * 0.72;
        ctx.fillStyle = isNight ? '#050c12' : '#2d4432';
        ctx.fillRect(0, groundY, width, height - groundY);

        // Water Lake Body reflection
        const lakeY = groundY + 30;
        const lakeGrad = ctx.createLinearGradient(0, lakeY, 0, height);
        lakeGrad.addColorStop(0, isNight ? '#091d29' : '#336271');
        lakeGrad.addColorStop(1, isNight ? '#040d13' : '#1e3c46');
        ctx.fillStyle = lakeGrad;
        ctx.fillRect(0, lakeY, width, height - lakeY);

        // Water surface ripples
        ctx.strokeStyle = isNight ? 'rgba(120, 180, 210, 0.18)' : 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = 1.2;
        for (let i = 0; i < 4; i++) {
          const ry = lakeY + 12 + i * 14;
          const shift = (frame * 0.4 + i * 40) % (width * 0.5);
          ctx.beginPath();
          ctx.moveTo(shift, ry);
          ctx.lineTo(shift + 60, ry);
          ctx.moveTo(width - shift, ry + 6);
          ctx.lineTo(width - shift - 80, ry + 6);
          ctx.stroke();
        }

        // Fountain Stone Basin & Niagara Water Emitter
        const fBasinX = width * 0.22;
        const fBasinY = groundY + 15;
        ctx.fillStyle = isNight ? '#1b2a33' : '#7d8a88';
        ctx.beginPath();
        ctx.ellipse(fBasinX, fBasinY, 50, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isNight ? '#334e5c' : '#52615f';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Spawn Niagara Water Droplets (GPU Depth Simulation)
        if (frame % 2 === 0) {
          const jetAngle = -Math.PI / 2 + (mousePos.x - fBasinX) * 0.0015;
          const speed = 4.2 + Math.random() * 1.5;
          waterDrops.push({
            x: fBasinX,
            y: fBasinY - 5,
            vx: Math.cos(jetAngle) * speed + (Math.random() - 0.5) * 0.8,
            vy: Math.sin(jetAngle) * speed,
            life: 60,
          });
        }

        // Update and draw water drops
        for (let i = waterDrops.length - 1; i >= 0; i--) {
          const d = waterDrops[i];
          d.vy += 0.18; // gravity
          d.x += d.vx;
          d.y += d.vy;
          d.life--;

          // Depth collision check with stone basin lip
          if (d.y >= fBasinY && Math.abs(d.x - fBasinX) < 48) {
            d.vy = -d.vy * 0.25; // bounce restitution
            d.vx *= 0.5; // friction
            d.y = fBasinY - 1;
          }

          ctx.fillStyle = isNight ? 'rgba(165, 220, 255, 0.75)' : 'rgba(220, 245, 255, 0.85)';
          ctx.beginPath();
          ctx.arc(d.x, d.y, 2, 0, Math.PI * 2);
          ctx.fill();

          if (d.life <= 0 || d.y > height) {
            waterDrops.splice(i, 1);
          }
        }

        // Niagara Fireflies (with Light Renderer glow halo)
        fireflies.forEach((f, idx) => {
          f.glowPhase += 0.05;
          f.vx += (Math.sin(frame * 0.02 + idx) - 0.5) * 0.08;
          f.vy += (Math.cos(frame * 0.02 + idx * 1.3) - 0.5) * 0.08;

          // Gentle attraction towards mouse
          const dx = mousePos.x - f.x;
          const dy = mousePos.y - f.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 30 && dist < 220) {
            f.vx += (dx / dist) * 0.04;
            f.vy += (dy / dist) * 0.04;
          }

          f.vx *= 0.96;
          f.vy *= 0.96;
          f.x += f.vx;
          f.y += f.vy;

          if (f.x < 10) f.x = width - 10;
          if (f.x > width - 10) f.x = 10;
          if (f.y < 20) f.y = groundY;
          if (f.y > groundY + 10) f.y = groundY;

          // Light Renderer emissive halo in night mode
          const brightness = 0.5 + Math.sin(f.glowPhase) * 0.45;
          if (isNight && brightness > 0.2) {
            const glow = ctx.createRadialGradient(f.x, f.y, 1, f.x, f.y, 16 * f.radius);
            glow.addColorStop(0, `rgba(255, 225, 100, ${0.45 * brightness})`);
            glow.addColorStop(0.5, `rgba(255, 180, 50, ${0.15 * brightness})`);
            glow.addColorStop(1, 'rgba(255, 180, 50, 0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(f.x, f.y, 16 * f.radius, 0, Math.PI * 2);
            ctx.fill();
          }

          // Firefly core particle
          ctx.fillStyle = isNight ? `rgba(255, 245, 160, ${brightness})` : 'rgba(180, 200, 160, 0.4)';
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        });

        // Interactive HUD Overlay
        ctx.fillStyle = isNight ? '#fef08a' : '#1e3a29';
        ctx.font = '12px "Fira Code", monospace';
        ctx.fillText(`Blueprint Day/Night: ${isNight ? 'Night (Moonlight, Volumetric Fog & Streetlamps)' : 'Day (Direct Sunlight & Warm GI)'} [Click to toggle]`, 20, 30);
        ctx.fillText(`Niagara VFX: GPU Depth Fountain (${waterDrops.length} drops) • Fireflies (${fireflies.length} Light Renderer particles)`, 20, 50);
      }

      // ==========================================
      // SIMULATION 4: CLAUDIO (72h XR Jam VR Experience)
      // ==========================================
      else if (project.id === 'claudio') {
        // Natural update logic
        if (claudioState.armSwing > 0.05) {
          claudioState.walkProgress += claudioState.armSwing * 0.08;
          claudioState.armSwing *= 0.92;
        }

        // Vitals decay (accelerated by decayMultiplier)
        if (claudioState.taskStep < 4) {
          claudioState.oxygen = Math.max(12, claudioState.oxygen - 0.02 * claudioState.decayMultiplier);
          claudioState.thirst = Math.max(8, claudioState.thirst - 0.028 * claudioState.decayMultiplier);
        }

        // Sky & Cupola Dome Background
        const domeGrad = ctx.createRadialGradient(width * 0.5, height * 0.3, 20, width * 0.5, height * 0.3, width * 0.7);
        if (claudioState.aiAnger > 0) {
          domeGrad.addColorStop(0, '#2d0a14');
          domeGrad.addColorStop(0.6, '#18070d');
          domeGrad.addColorStop(1, '#080205');
        } else {
          domeGrad.addColorStop(0, '#0a232c');
          domeGrad.addColorStop(0.6, '#06161d');
          domeGrad.addColorStop(1, '#02080a');
        }
        ctx.fillStyle = domeGrad;
        ctx.fillRect(0, 0, width, height);

        // Cupola Geodesic Lattice lines
        ctx.strokeStyle = claudioState.aiAnger > 0 ? 'rgba(239, 68, 68, 0.15)' : 'rgba(56, 189, 248, 0.12)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 7; i++) {
          const cx = (width * i) / 6;
          ctx.beginPath();
          ctx.moveTo(cx, 0);
          ctx.lineTo(width * 0.5, height * 0.55);
          ctx.stroke();
        }
        for (let j = 1; j <= 4; j++) {
          const r = j * 65;
          ctx.beginPath();
          ctx.arc(width * 0.5, height * 0.25, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Distant Monolithic Data Center Tower (Claudio's Core)
        const towerW = 120;
        const towerH = 180;
        const towerX = width * 0.5 - towerW * 0.5;
        const towerY = height * 0.25;

        // Server Monolith body
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = claudioState.aiAnger > 0 ? '#ef4444' : '#38bdf8';
        ctx.lineWidth = 2;
        ctx.fillRect(towerX, towerY, towerW, towerH);
        ctx.strokeRect(towerX, towerY, towerW, towerH);

        // Pulsing Server Rack LEDs
        const rackRows = 8;
        for (let r = 0; r < rackRows; r++) {
          const ry = towerY + 16 + r * 19;
          for (let c = 0; c < 5; c++) {
            const rx = towerX + 14 + c * 20;
            const blink = (frame + r * 7 + c * 11) % 30 < 15;
            ctx.fillStyle = claudioState.taskStep === 4 
              ? '#475569' 
              : claudioState.aiAnger > 0 
                ? (blink ? '#ef4444' : '#7f1d1d') 
                : (blink ? '#22c55e' : '#047857');
            ctx.fillRect(rx, ry, 12, 6);
          }
        }

        // Central AI Core Eye (Claudio)
        const eyeX = width * 0.5;
        const eyeY = towerY + 90;
        const eyeGlow = ctx.createRadialGradient(eyeX, eyeY, 2, eyeX, eyeY, 35);
        if (claudioState.taskStep === 4) {
          eyeGlow.addColorStop(0, '#64748b');
          eyeGlow.addColorStop(1, 'transparent');
        } else if (claudioState.aiAnger > 0) {
          eyeGlow.addColorStop(0, '#ef4444');
          eyeGlow.addColorStop(0.5, 'rgba(239, 68, 68, 0.4)');
          eyeGlow.addColorStop(1, 'transparent');
        } else {
          eyeGlow.addColorStop(0, '#38bdf8');
          eyeGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.4)');
          eyeGlow.addColorStop(1, 'transparent');
        }
        ctx.fillStyle = eyeGlow;
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, 35, 0, Math.PI * 2);
        ctx.fill();

        // Floor / Pathway with depth perspective
        const groundY = height * 0.65;
        const floorGrad = ctx.createLinearGradient(0, groundY, 0, height);
        floorGrad.addColorStop(0, '#09151c');
        floorGrad.addColorStop(1, '#03080b');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, groundY, width, height - groundY);

        // Perspective grid lines on floor (moving with walkProgress)
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.lineWidth = 1;
        const offset = (claudioState.walkProgress * 4) % 40;
        for (let y = groundY; y < height; y += 18) {
          const py = y + (offset * (y - groundY)) / (height - groundY);
          if (py < height) {
            ctx.beginPath();
            ctx.moveTo(0, py);
            ctx.lineTo(width, py);
            ctx.stroke();
          }
        }

        // Left Station: Fountain (Hydration)
        const fountainX = 70;
        const fountainY = height - 60;
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#475569';
        ctx.fillRect(fountainX - 45, fountainY - 25, 90, 45);
        ctx.strokeRect(fountainX - 45, fountainY - 25, 90, 45);
        // Water inside
        if (claudioState.taskStep < 2) {
          ctx.fillStyle = 'rgba(56, 189, 248, 0.7)';
          ctx.fillRect(fountainX - 40, fountainY - 15, 80, 20);
          ctx.fillStyle = '#e0f2fe';
          ctx.font = '11px sans-serif';
          ctx.fillText('Fountain (Drink)', fountainX - 38, fountainY - 32);
        } else {
          ctx.fillStyle = '#475569';
          ctx.fillRect(fountainX - 40, fountainY - 15, 80, 20);
          ctx.fillStyle = '#94a3b8';
          ctx.font = '10px sans-serif';
          ctx.fillText('Fountain [Dry]', fountainX - 35, fountainY - 32);
        }

        // Right Station: Oxygen recharge valve
        const valveX = width - 70;
        const valveY = height - 60;
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#475569';
        ctx.fillRect(valveX - 45, valveY - 25, 90, 45);
        ctx.strokeRect(valveX - 45, valveY - 25, 90, 45);
        ctx.fillStyle = 'rgba(52, 211, 153, 0.7)';
        ctx.fillRect(valveX - 40, valveY - 15, 80, 20);
        ctx.fillStyle = '#d1fae5';
        ctx.font = '11px sans-serif';
        ctx.fillText('Oxygen (Turn Valve)', valveX - 48, valveY - 32);

        // Center Task Objective Marker
        const taskY = height * 0.58;
        let taskLabel = '';
        if (claudioState.taskStep === 0) taskLabel = `Power Plant: Pull Breaker [${Math.min(100, Math.round((claudioState.walkProgress / 30) * 100))}%]`;
        else if (claudioState.taskStep === 1) taskLabel = `Divert River for Servers [${Math.min(100, Math.round(((claudioState.walkProgress - 30) / 40) * 100))}%]`;
        else if (claudioState.taskStep === 2) taskLabel = `Infiltrate Central Data Center [${Math.min(100, Math.round(((claudioState.walkProgress - 70) / 40) * 100))}%]`;
        else if (claudioState.taskStep === 3) taskLabel = `Shut Claudio down at breaker! [${Math.min(100, Math.round(((claudioState.walkProgress - 110) / 30) * 100))}%]`;
        else taskLabel = `Claudio Deactivated • Dome Saved`;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = claudioState.aiAnger > 0 ? '#ef4444' : '#eab308';
        ctx.lineWidth = 1.5;
        const pillW = 340;
        ctx.fillRect(width * 0.5 - pillW * 0.5, taskY - 20, pillW, 30);
        ctx.strokeRect(width * 0.5 - pillW * 0.5, taskY - 20, pillW, 30);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(taskLabel, width * 0.5, taskY);
        ctx.textAlign = 'start';

        // VR Arms & Controllers (Simulating Arm-Swinging Locomotion)
        const armPhase = (frame * 0.15) + (claudioState.armSwing * 0.5);
        const leftArmY = height - 90 + Math.sin(armPhase) * (18 + claudioState.armSwing * 2);
        const rightArmY = height - 90 - Math.sin(armPhase) * (18 + claudioState.armSwing * 2);

        // Left Controller / Hand (with Wrist Vitals Gauge)
        const leftHandX = width * 0.32;
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(leftHandX, leftArmY, 28, 42, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Wrist HUD: Oxygen and Thirst
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(leftHandX - 22, leftArmY - 20, 44, 28);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(leftHandX - 20, leftArmY - 16, (40 * claudioState.oxygen) / 100, 8);
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(leftHandX - 20, leftArmY - 6, (40 * claudioState.thirst) / 100, 8);

        // Right Controller / Hand
        const rightHandX = width * 0.68;
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#64748b';
        ctx.beginPath();
        ctx.ellipse(rightHandX, rightArmY, 28, 42, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Radio Transmission Subtitle from Claudio
        ctx.fillStyle = 'rgba(2, 6, 23, 0.9)';
        ctx.strokeStyle = claudioState.aiAnger > 0 ? '#ef4444' : '#0284c7';
        ctx.lineWidth = 1.5;
        const boxH = 46;
        ctx.fillRect(20, height - 54, width - 40, boxH);
        ctx.strokeRect(20, height - 54, width - 40, boxH);

        ctx.fillStyle = claudioState.aiAnger > 0 ? '#fca5a5' : '#7dd3fc';
        ctx.font = 'bold 11px font-mono, monospace';
        ctx.fillText(claudioState.aiAnger > 0 ? 'CLAUDIO [CRITICAL PRIORITY]:' : 'CLAUDIO [DATA CENTER AI]:', 30, height - 38);

        ctx.fillStyle = '#f8fafc';
        ctx.font = '11px sans-serif';
        ctx.fillText(claudioState.claudioMessage, 30, height - 20);

        // HUD Metrics Top Left
        ctx.fillStyle = '#38bdf8';
        ctx.font = '12px "Fira Code", monospace';
        ctx.fillText(`VR Locomotion: Arm-Swinging (Swing mouse or click to advance)`, 20, 26);
        ctx.fillText(`Vitals: O2: ${Math.round(claudioState.oxygen)}% • H2O: ${Math.round(claudioState.thirst)}% • Drain Multiplier: ${claudioState.decayMultiplier.toFixed(1)}x`, 20, 46);
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('click', handleCanvasClick);
      canvas.removeEventListener('mousemove', handleMouseMove);
      if (audioCtx) {
        try {
          audioCtx.close();
        } catch (e) {}
      }
    };
  }, [project, soundEnabled, shellType]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        id="interactive-demo-modal"
        className="relative w-full max-w-4xl bg-[#22383E] border border-[#335C67] rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#1E343B] border-b border-[#335C67]/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#335C67] border border-[#E09F3E]/40 flex items-center justify-center text-[#FFF3B0]">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-lg text-white">
                  Web Simulator: {project.title}
                </h3>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#FFF3B0] text-[#22383E] border border-[#E09F3E]/40 font-semibold">
                  {project.engine} Core
                </span>
              </div>
              <p className="text-xs text-[#FAF7E8]/80 font-mono">
                Gameplay mechanic prototype running in-browser
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2 rounded-xl border transition-colors ${
                soundEnabled 
                  ? 'bg-[#335C67] border-[#E8DEC0]/40 text-white' 
                  : 'bg-[#22383E] border-[#335C67] text-neutral-400'
              }`}
              title={soundEnabled ? 'Mute Audio' : 'Unmute Audio'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-neutral-400" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#335C67] hover:bg-[#9E2A2B] text-[#FAF7E8] transition-colors"
              aria-label="Close demo"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Canvas Stage */}
        <div className="relative bg-black w-full overflow-hidden flex items-center justify-center">
          <canvas
            ref={canvasRef}
            className="w-full cursor-pointer select-none"
            style={{ minHeight: '380px', maxHeight: '440px' }}
          />

          {/* Quick HUD badge */}
          <div className="absolute top-3 right-3 flex items-center gap-2">
            <div className="px-3 py-1 rounded-full bg-[#1E343B]/85 backdrop-blur-md border border-[#335C67] text-xs font-mono text-[#FFF3B0]">
              Score: {score} pts
            </div>
          </div>

          {/* Toast Notification message */}
          {message && (
            <div className="absolute bottom-3 left-4 right-4 p-2.5 rounded-xl bg-[#22383E]/95 backdrop-blur-md border border-[#E09F3E]/80 text-xs font-mono text-[#FFF3B0] flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
              <Sparkles className="w-4 h-4 text-[#E09F3E] shrink-0" />
              <span className="truncate">{message}</span>
            </div>
          )}
        </div>

        {/* Control Bar & Instructions */}
        <div className="p-4 sm:p-5 bg-[#1E343B] border-t border-[#335C67]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#FAF7E8] font-mono flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#E09F3E] shrink-0" />
            <span>{project.playableDemo.demoInstructions}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {project.id === 'shell-we-go' && (
              <button
                onClick={() => {
                  setShellType((prev) => (prev === 'Standard' ? 'Heavy' : prev === 'Heavy' ? 'Aerodynamic' : 'Standard'));
                }}
                className="px-3 py-1.5 rounded-lg bg-[#335C67] hover:bg-[#22383E] text-[#FAF7E8] text-xs font-mono border border-[#E8DEC0]/30 transition-colors"
              >
                Switch Shell ({shellType})
              </button>
            )}
            <button
              onClick={() => {
                setScore(0);
                setMessage('Simulation reset.');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#335C67] hover:bg-[#22383E] text-[#FAF7E8] text-xs font-mono transition-colors border border-[#E8DEC0]/30"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
