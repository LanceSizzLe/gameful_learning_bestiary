import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { monsterImages } from "@/data/monsterImages";
import { BESTIARY_DATA } from "@/data/bestiaryData";

const CODE_SNIPPETS = [
  "const initQuest = () => {",
  "  return startLearning();",
  "};",
  "function rollD20() {",
  "  return Math.random() * 20;",
  "}",
  "class Monster {",
  "  defeat() { return xp; }",
  "}",
  "async function fetchBestiary() {",
  "  const data = await fetch();",
  "  return data.json();",
  "}",
  "const skills = ['STR', 'DEX'];",
  "type Affinity = 'planning';",
  "import { Quest } from './types';",
  "export const DIFFICULTY = 20;",
  "const calculateXP = (cr) => cr * 100;",
  "interface BestiaryEntry {",
  "  id: string;",
  "  name: string;",
  "  cr: number;",
  "}",
];

const generateCodeBlock = (): string => {
  const lines: string[] = [];
  for (let i = 0; i < 25; i++) {
    const snippet = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];
    lines.push(snippet);
  }
  return lines.join("\n");
};

interface CardData {
  id: string;
  name: string;
  imageUrl: string;
  codeBlock: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  alpha: number;
}

export const HeroCardScanner = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [containerWidth, setContainerWidth] = useState(1200);
  const [isMobile, setIsMobile] = useState(false);
  const animationRef = useRef<number>(0);
  const positionRef = useRef(0);
  const lastTimeRef = useRef(0);
  const particlesRef = useRef<Particle[]>([]);
  const scanningRef = useRef(false);

  // Responsive settings
  const CARD_WIDTH = isMobile ? 90 : 140;
  const CARD_HEIGHT = isMobile ? 140 : 220;
  const SECTION_HEIGHT = isMobile ? 320 : 420;
  const ARCH_AMPLITUDE = isMobile ? 50 : 80;
  const CARD_GAP = isMobile ? 100 : 160;
  const SPEED = isMobile ? 40 : 60; // pixels per second

  const cards = useMemo((): CardData[] => {
    const monsters = BESTIARY_DATA.monsters.slice(0, 10);
    return [...monsters, ...monsters, ...monsters].map((m) => ({
      id: m.id + Math.random(),
      name: m.name,
      imageUrl: monsterImages[m.id] || "/placeholder.svg",
      codeBlock: generateCodeBlock(),
    }));
  }, []);

  const totalWidth = cards.length * CARD_GAP;
  const centerX = containerWidth / 2;

  useEffect(() => {
    const updateDimensions = () => {
      setContainerWidth(window.innerWidth);
      setIsMobile(window.innerWidth < 768);
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Particle system
  const createParticle = useCallback((x: number, y: number): Particle => {
    return {
      x,
      y,
      vx: (Math.random() - 0.3) * 2,
      vy: (Math.random() - 0.5) * 1.5,
      life: 1,
      maxLife: 0.5 + Math.random() * 0.5,
      size: 1 + Math.random() * 2,
      alpha: 0.6 + Math.random() * 0.4,
    };
  }, []);

  const updateParticles = useCallback((dt: number, scanning: boolean) => {
    const particles = particlesRef.current;
    
    // Add new particles when scanning
    if (scanning && particles.length < 150) {
      const topY = SECTION_HEIGHT / 2 - ARCH_AMPLITUDE - CARD_HEIGHT / 2 - 20;
      const bottomY = SECTION_HEIGHT / 2 + 50;
      for (let i = 0; i < 3; i++) {
        const y = topY + Math.random() * (bottomY - topY);
        particles.push(createParticle(centerX, y));
      }
    }

    // Update existing particles - remove if they go too far from centerX
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= dt / p.maxLife;
      
      // Remove particles that are dead OR too far from the scanner centerline
      if (p.life <= 0 || Math.abs(p.x - centerX) > 40) {
        particles.splice(i, 1);
      }
    }
  }, [centerX, createParticle, SECTION_HEIGHT, ARCH_AMPLITUDE, CARD_HEIGHT]);

  // Main animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size with device pixel ratio for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    canvas.width = containerWidth * dpr;
    canvas.height = SECTION_HEIGHT * dpr;
    canvas.style.width = `${containerWidth}px`;
    canvas.style.height = `${SECTION_HEIGHT}px`;
    ctx.scale(dpr, dpr);

    const cardImages: Map<string, HTMLImageElement> = new Map();
    let imagesLoaded = 0;
    const totalImages = new Set(cards.map(c => c.imageUrl)).size;

    // Preload images with better error handling
    const uniqueUrls = [...new Set(cards.map(c => c.imageUrl))];
    uniqueUrls.forEach((url) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        imagesLoaded++;
        cardImages.set(url, img);
      };
      img.onerror = () => {
        imagesLoaded++;
        // Create a fallback colored rectangle for failed images
        const fallbackCanvas = document.createElement('canvas');
        fallbackCanvas.width = CARD_WIDTH;
        fallbackCanvas.height = CARD_HEIGHT;
        const fallbackCtx = fallbackCanvas.getContext('2d');
        if (fallbackCtx) {
          // Create a gradient fallback
          const gradient = fallbackCtx.createLinearGradient(0, 0, CARD_WIDTH, CARD_HEIGHT);
          gradient.addColorStop(0, 'hsl(154, 40%, 20%)');
          gradient.addColorStop(1, 'hsl(197, 40%, 15%)');
          fallbackCtx.fillStyle = gradient;
          fallbackCtx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
          
          // Add a placeholder icon
          fallbackCtx.fillStyle = 'hsla(154, 100%, 50%, 0.3)';
          fallbackCtx.font = `${CARD_WIDTH * 0.4}px sans-serif`;
          fallbackCtx.textAlign = 'center';
          fallbackCtx.textBaseline = 'middle';
          fallbackCtx.fillText('?', CARD_WIDTH / 2, CARD_HEIGHT / 2);
        }
        // Create an image from the fallback canvas
        const fallbackImg = new Image();
        fallbackImg.src = fallbackCanvas.toDataURL();
        cardImages.set(url, fallbackImg);
      };
      img.src = url;
    });

    const drawRoundedRect = (
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) => {
      if (w <= 0 || h <= 0) return;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    // Arc function - creates upward curve with peak at centre
    const getArchY = (screenX: number): number => {
      const normalised = (screenX - centerX) / (containerWidth * 0.6);
      const clamped = Math.max(-1, Math.min(1, normalised));
      // Move cards down by 40px (was +30, now +70)
      const baseY = SECTION_HEIGHT / 2 + 70;
      // Parabolic curve - highest at centre (normalised = 0)
      return baseY - ARCH_AMPLITUDE * (1 - clamped * clamped);
    };

    // Rotation based on position on arc
    const getRotation = (screenX: number): number => {
      const normalised = (screenX - centerX) / (containerWidth * 0.6);
      return normalised * 12; // degrees - tilts cards on the curve
    };

    let scannerGlow = 0.4;

    const animate = (currentTime: number) => {
      const dt = lastTimeRef.current ? (currentTime - lastTimeRef.current) / 1000 : 0.016;
      lastTimeRef.current = currentTime;

      ctx.clearRect(0, 0, containerWidth, SECTION_HEIGHT);

      // Move cards left to right
      positionRef.current += SPEED * dt;
      if (positionRef.current > totalWidth / 3) {
        positionRef.current -= totalWidth / 3;
      }

      let anyCardAtScanner = false;

      // Draw cards
      cards.forEach((card, index) => {
        // Calculate world position (loops infinitely)
        let worldX = (index * CARD_GAP - positionRef.current) % totalWidth;
        if (worldX < -totalWidth / 2) worldX += totalWidth;
        if (worldX > totalWidth / 2) worldX -= totalWidth;

        const screenX = worldX + centerX;

        // Skip if off-screen
        if (screenX < -CARD_WIDTH || screenX > containerWidth + CARD_WIDTH) return;

        const archY = getArchY(screenX);
        const rotation = getRotation(screenX);
        const cardX = screenX - CARD_WIDTH / 2;
        const cardY = archY - CARD_HEIGHT / 2;

        // Check if card is passing through scanner
        const distFromCenter = Math.abs(screenX - centerX);
        if (distFromCenter < CARD_WIDTH * 0.4) {
          anyCardAtScanner = true;
        }

        // Calculate clip percentage (0 = full image, 1 = full code)
        // Transformation starts exactly at the midpoint scanner line
        const scannerLine = centerX;
        const cardLeftEdge = cardX;
        
        // How much of the card has passed the scanner (only starts clipping at midpoint)
        const passedAmount = scannerLine - cardLeftEdge;
        const clipPercent = Math.max(0, Math.min(1, passedAmount / CARD_WIDTH));

        ctx.save();
        ctx.translate(screenX, archY);
        ctx.rotate((rotation * Math.PI) / 180);
        ctx.translate(-screenX, -archY);

        const img = cardImages.get(card.imageUrl);
        const cornerRadius = 10;

        // Draw the code portion on the LEFT (revealed as card passes scanner)
        if (clipPercent > 0) {
          const codeWidth = CARD_WIDTH * clipPercent;
          
          if (codeWidth > 0) {
            ctx.save();
            ctx.beginPath();
            drawRoundedRect(cardX, cardY, codeWidth, CARD_HEIGHT, cornerRadius);
            ctx.clip();

            // Code text only - no background, no border
            const fontSize = isMobile ? 6 : 8;
            ctx.font = `${fontSize}px 'Courier New', monospace`;
            
            const lines = card.codeBlock.split("\n");
            const lineHeight = fontSize + 2;
            const padding = 6;
            
            lines.forEach((line, lineIndex) => {
              const textY = cardY + padding + lineIndex * lineHeight + fontSize;
              if (textY < cardY + CARD_HEIGHT - padding) {
                // Gradient text color from theme
                const gradient = ctx.createLinearGradient(cardX, textY, cardX + codeWidth, textY);
                gradient.addColorStop(0, "hsla(154, 100%, 65%, 0.95)");
                gradient.addColorStop(0.5, "hsla(180, 100%, 70%, 0.85)");
                gradient.addColorStop(1, "hsla(197, 100%, 60%, 0.75)");
                ctx.fillStyle = gradient;
                ctx.fillText(line.substring(0, 24), cardX + padding, textY);
              }
            });

            ctx.restore();
          }
        }

        // Draw the image portion on the RIGHT (shrinks as card passes scanner)
        if (clipPercent < 1 && img) {
          const imageStartX = cardX + CARD_WIDTH * clipPercent;
          const imageWidth = CARD_WIDTH * (1 - clipPercent);
          if (imageWidth > 0) {
            ctx.save();
            ctx.beginPath();
            drawRoundedRect(imageStartX, cardY, imageWidth, CARD_HEIGHT, cornerRadius);
            ctx.clip();

            // Shadow
            ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
            ctx.shadowBlur = 25;
            ctx.shadowOffsetY = 10;

            ctx.drawImage(img, cardX, cardY, CARD_WIDTH, CARD_HEIGHT);
            ctx.restore();
          }
        }

        ctx.restore();
      });

      scanningRef.current = anyCardAtScanner;

      // Smooth scanner glow transition
      const targetGlow = anyCardAtScanner ? 1 : 0.4;
      scannerGlow += (targetGlow - scannerGlow) * 0.08;

      // Update and draw particles
      updateParticles(dt, anyCardAtScanner);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // Draw particles
      particlesRef.current.forEach((p) => {
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        gradient.addColorStop(0, `hsla(154, 100%, 70%, ${p.alpha * p.life})`);
        gradient.addColorStop(0.5, `hsla(180, 100%, 60%, ${p.alpha * p.life * 0.5})`);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw scanner beam - narrow, tapered (thick in middle, pointy at edges)
      const topY = 30;
      const bottomY = SECTION_HEIGHT - 30;
      const peakY = SECTION_HEIGHT / 2 - ARCH_AMPLITUDE * 0.5;
      const maxWidth = 1 + scannerGlow * 2; // Much narrower beam

      // Outer glow - smaller radius
      const outerGlowGradient = ctx.createRadialGradient(
        centerX, peakY, 0,
        centerX, peakY, maxWidth * 8
      );
      outerGlowGradient.addColorStop(0, `hsla(154, 100%, 60%, ${0.3 * scannerGlow})`);
      outerGlowGradient.addColorStop(0.4, `hsla(180, 100%, 55%, ${0.15 * scannerGlow})`);
      outerGlowGradient.addColorStop(1, "transparent");
      ctx.fillStyle = outerGlowGradient;
      ctx.fillRect(centerX - maxWidth * 8, topY, maxWidth * 16, bottomY - topY);

      // Tapered beam shape (narrow lens)
      ctx.beginPath();
      ctx.moveTo(centerX, topY);
      ctx.quadraticCurveTo(centerX + maxWidth, peakY, centerX, bottomY);
      ctx.quadraticCurveTo(centerX - maxWidth, peakY, centerX, topY);
      ctx.closePath();

      const beamGradient = ctx.createLinearGradient(centerX, topY, centerX, bottomY);
      beamGradient.addColorStop(0, "hsla(180, 100%, 95%, 0)");
      beamGradient.addColorStop(0.15, `hsla(180, 100%, 90%, ${0.35 * scannerGlow})`);
      beamGradient.addColorStop(0.5, `hsla(154, 100%, 95%, ${0.8 * scannerGlow})`);
      beamGradient.addColorStop(0.85, `hsla(180, 100%, 90%, ${0.35 * scannerGlow})`);
      beamGradient.addColorStop(1, "hsla(180, 100%, 95%, 0)");
      ctx.fillStyle = beamGradient;
      ctx.fill();

      // Inner bright core - very thin
      ctx.beginPath();
      ctx.moveTo(centerX, topY + 30);
      ctx.quadraticCurveTo(centerX + maxWidth * 0.3, peakY, centerX, bottomY - 30);
      ctx.quadraticCurveTo(centerX - maxWidth * 0.3, peakY, centerX, topY + 30);
      ctx.closePath();
      ctx.fillStyle = `hsla(0, 0%, 100%, ${0.9 * scannerGlow})`;
      ctx.fill();

      ctx.restore();

      animationRef.current = requestAnimationFrame(animate);
    };

    // Start animation once some images are loaded
    const checkAndStart = () => {
      if (imagesLoaded >= 3) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setTimeout(checkAndStart, 50);
      }
    };
    checkAndStart();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [cards, containerWidth, centerX, totalWidth, isMobile, CARD_WIDTH, CARD_HEIGHT, CARD_GAP, SECTION_HEIGHT, ARCH_AMPLITUDE, SPEED, updateParticles]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-background"
      style={{ height: `${SECTION_HEIGHT}px` }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ willChange: 'transform' }}
      />

      {/* Edge fades */}
      <div className="absolute inset-y-0 left-0 w-20 sm:w-28 md:w-40 lg:w-56 bg-gradient-to-r from-background via-background/95 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 sm:w-28 md:w-40 lg:w-56 bg-gradient-to-l from-background via-background/95 to-transparent z-10 pointer-events-none" />
    </div>
  );
};
