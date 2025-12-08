import { useRef, useEffect, useCallback, useState } from 'react';
import type { Monster } from '@/data/bestiaryData';
import { getMonsterImage } from '@/data/monsterImages';
import { getDifficultyByValue } from '@/data/difficultyConfig';
import { getAffinityByValue } from '@/data/affinityConfig';

interface ParallaxMonsterCardProps {
  monster: Monster;
  className?: string;
}

// Monster layer configuration type for future layered artwork
export interface MonsterLayerConfig {
  src: string;
  zIndex: number;
  blend?: GlobalCompositeOperation | null;
  opacity?: number;
}

// Future: Monster-specific layer configurations
// When you have layered artwork, define them here like:
// const monsterLayerConfigs: Record<string, MonsterLayerConfig[]> = {
//   'red-tape': [
//     { src: '/layers/red-tape/bg.png', zIndex: -2, blend: null, opacity: 1 },
//     { src: '/layers/red-tape/mid.png', zIndex: -1, blend: 'overlay', opacity: 0.8 },
//     { src: '/layers/red-tape/monster.png', zIndex: 0, blend: null, opacity: 1 },
//     { src: '/layers/red-tape/fg.png', zIndex: 1.5, blend: null, opacity: 0.9 },
//   ],
// };

export const ParallaxMonsterCard = ({ monster, className = '' }: ParallaxMonsterCardProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Pointer state for parallax
  const pointerRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const movingRef = useRef(false);
  const animationRef = useRef<number | null>(null);

  const monsterImage = getMonsterImage(monster.id);
  const difficulty = getDifficultyByValue(monster.difficulty);
  const affinity = getAffinityByValue(monster.affinity);
  const DifficultyIcon = difficulty.Icon;

  const capitalizeFirst = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  // Animation loop for smooth easing - only runs when interacting
  const animate = useCallback(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    
    if (!container || !image) {
      if (movingRef.current || Math.abs(pointerRef.current.x) > 0.5 || Math.abs(pointerRef.current.y) > 0.5) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        animationRef.current = null;
      }
      return;
    }

    // Ease towards target
    const easing = 0.08;
    pointerRef.current.x += (targetRef.current.x - pointerRef.current.x) * easing;
    pointerRef.current.y += (targetRef.current.y - pointerRef.current.y) * easing;

    const { x, y } = pointerRef.current;
    
    // Apply 3D rotation to container
    const rotateX = (y * -0.08).toFixed(2);
    const rotateY = (x * 0.08).toFixed(2);
    container.style.transform = `perspective(1500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    // Apply parallax offset to image layers
    const translateX = (x * 0.15).toFixed(2);
    const translateY = (y * 0.15).toFixed(2);
    const scale = 1.05 + Math.abs(x * 0.0002) + Math.abs(y * 0.0002);
    image.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale.toFixed(3)})`;

    // Continue animating only if not at rest
    if (movingRef.current || Math.abs(pointerRef.current.x - targetRef.current.x) > 0.1 || Math.abs(pointerRef.current.y - targetRef.current.y) > 0.1) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      animationRef.current = null;
    }
  }, []);

  // Start animation only when interacting
  const startAnimation = useCallback(() => {
    if (!animationRef.current) {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [animate]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Mouse/touch handlers
  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const centreX = rect.left + rect.width / 2;
    const centreY = rect.top + rect.height / 2;
    
    if (movingRef.current) {
      targetRef.current = {
        x: (e.clientX - centreX) * 0.8,
        y: (e.clientY - centreY) * 0.8,
      };
    } else {
      targetRef.current = {
        x: (e.clientX - centreX) * 0.3,
        y: (e.clientY - centreY) * 0.3,
      };
    }
    startAnimation();
  }, [startAnimation]);

  const handlePointerDown = useCallback(() => {
    movingRef.current = true;
    startAnimation();
  }, [startAnimation]);

  const handlePointerUp = useCallback(() => {
    movingRef.current = false;
    targetRef.current = { x: 0, y: 0 };
    startAnimation();
  }, [startAnimation]);

  const handlePointerLeave = useCallback(() => {
    movingRef.current = false;
    targetRef.current = { x: 0, y: 0 };
    startAnimation();
  }, [startAnimation]);

  if (!monsterImage) {
    return (
      <div className={`relative h-full bg-background-secondary rounded-2xl border border-border flex items-center justify-center ${className}`}>
        <span className="text-foreground-secondary text-sm">No artwork available</span>
      </div>
    );
  }

  return (
    <div 
      className={`relative h-full ${className}`}
      style={{ perspective: '1500px' }}
    >
      {/* Card Container with 3D transform */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className="relative h-full bg-gradient-to-br from-background-secondary via-background to-background-tertiary rounded-2xl border-2 border-border overflow-hidden cursor-grab active:cursor-grabbing transition-shadow duration-300 hover:shadow-[0_0_60px_var(--affinity-glow)]"
        style={{
          '--affinity-glow': affinity.glowColor,
          transformStyle: 'preserve-3d',
          transition: 'box-shadow 0.3s ease',
        } as React.CSSProperties}
      >
        {/* Image container - full height with object-cover */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            ref={imageRef}
            src={monsterImage}
            alt={monster.name}
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover object-top transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            style={{
              transformOrigin: 'center center',
            }}
          />
          
          {/* Vignette overlay */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)',
            }}
          />
        </div>

        {/* Loading state */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-background flex items-center justify-center z-10">
            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        )}

        {/* Corner accent decorations - small triangular corners without rounded edges */}
        <div className="absolute inset-0 pointer-events-none" style={{ transform: 'translateZ(20px)' }}>
          <div className="absolute top-3 left-3 w-6 h-6">
            <div className="absolute top-0 left-0 w-full h-0.5 bg-primary/50" />
            <div className="absolute top-0 left-0 h-full w-0.5 bg-primary/50" />
          </div>
          <div className="absolute top-3 right-3 w-6 h-6">
            <div className="absolute top-0 right-0 w-full h-0.5 bg-primary/50" />
            <div className="absolute top-0 right-0 h-full w-0.5 bg-primary/50" />
          </div>
          <div className="absolute bottom-3 left-3 w-6 h-6">
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary/50" />
            <div className="absolute bottom-0 left-0 h-full w-0.5 bg-primary/50" />
          </div>
          <div className="absolute bottom-3 right-3 w-6 h-6">
            <div className="absolute bottom-0 right-0 w-full h-0.5 bg-primary/50" />
            <div className="absolute bottom-0 right-0 h-full w-0.5 bg-primary/50" />
          </div>
        </div>

        {/* Difficulty indicator */}
        <div 
          className={`absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${difficulty.gradient} shadow-lg z-20`}
          style={{ 
            boxShadow: `0 0 15px ${difficulty.glowColor}`,
            transform: 'translateZ(40px)',
          }}
        >
          <DifficultyIcon className="w-5 h-5 text-white drop-shadow-md" />
        </div>

        {/* CR badge */}
        <div 
          className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-sm font-bold bg-black/70 backdrop-blur-sm text-white shadow-lg z-20"
          style={{ transform: 'translateZ(40px)' }}
        >
          CR {monster.cr}
        </div>

        {/* Bottom info strip */}
        <div 
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-5 pt-16 z-20"
          style={{ transform: 'translateZ(30px)' }}
        >
          <h3 className="font-serif text-2xl xl:text-3xl font-bold text-white mb-1 drop-shadow-lg">
            {monster.name}
          </h3>
          <p className="text-white/80 text-sm italic line-clamp-2 mb-3">
            {monster.tagline}
          </p>
          
          {/* Badges */}
          <div className="flex flex-wrap gap-1.5">
            <span 
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide bg-gradient-to-r ${affinity.gradient} text-white shadow-md`}
            >
              {capitalizeFirst(monster.affinity)}
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide bg-white/20 text-white backdrop-blur-sm">
              {monster.category.split(' ')[0]}
            </span>
          </div>
        </div>

        {/* Shine effect layer */}
        <div 
          className="absolute inset-0 pointer-events-none z-10 opacity-0 hover:opacity-100 transition-opacity duration-700"
          style={{
            background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)',
            transform: 'translateZ(50px)',
          }}
        />
      </div>

      {/* Reflection/glow underneath */}
      <div 
        className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[85%] h-12 blur-2xl opacity-40"
        style={{ 
          background: `radial-gradient(ellipse at center, ${affinity.glowColor} 0%, transparent 70%)` 
        }}
      />
    </div>
  );
};
