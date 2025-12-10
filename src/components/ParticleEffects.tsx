import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SceneAnalysis } from '../types/SceneAnalysis';

interface Particle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  lifetime: number;
  maxLifetime: number;
}

interface ParticleEffectsProps {
  sceneAnalysis: SceneAnalysis | null;
}

export function ParticleEffects({ sceneAnalysis }: ParticleEffectsProps) {
  const particlesRef = useRef<Particle[]>([]);
  const pointsRef = useRef<THREE.Points>(null);
  const spawnTimerRef = useRef(0);

  const particleType = useMemo(() => {
    if (!sceneAnalysis) return null;

    // Weather-based particles take priority
    if (sceneAnalysis.weather === 'rainy' || sceneAnalysis.weather === 'stormy') {
      return 'rain';
    } else if (sceneAnalysis.weather === 'snowy') {
      return 'snow';
    } else if (sceneAnalysis.weather === 'foggy') {
      return 'fog';
    }

    // Mood-based particles
    if (sceneAnalysis.mood === 'whimsical' || sceneAnalysis.mood === 'romantic') {
      return 'sparkles';
    } else if (sceneAnalysis.mood === 'dark' || sceneAnalysis.mood === 'mysterious') {
      return 'fog';
    }

    return null;
  }, [sceneAnalysis]);

  const maxParticles = 500;
  const spawnRadius = 2;

  const geometry = useMemo(() => new THREE.BufferGeometry(), []);
  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: particleType === 'rain' ? 0.01 : particleType === 'snow' ? 0.02 : 0.015,
      color: getParticleColor(particleType),
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
  }, [particleType]);

  useFrame((_, delta) => {
    if (!sceneAnalysis || !particleType) {
      particlesRef.current = [];
      updateGeometry();
      return;
    }

    const intensity = sceneAnalysis.intensity / 10;
    const spawnRate = getSpawnRate(particleType, intensity);

    // Spawn new particles
    spawnTimerRef.current += delta;
    if (spawnTimerRef.current > 1 / spawnRate && particlesRef.current.length < maxParticles) {
      spawnParticle(particleType);
      spawnTimerRef.current = 0;
    }

    // Update existing particles
    particlesRef.current = particlesRef.current.filter((particle) => {
      particle.lifetime += delta;
      particle.position.add(particle.velocity.clone().multiplyScalar(delta));

      // Remove particles that exceeded lifetime or went too far
      return particle.lifetime < particle.maxLifetime && particle.position.y > -3;
    });

    updateGeometry();
  });

  const spawnParticle = (type: string) => {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * spawnRadius;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = 2 + Math.random();

    const velocity = getParticleVelocity(type);
    const maxLifetime = getParticleLifetime(type);

    particlesRef.current.push({
      position: new THREE.Vector3(x, y, z),
      velocity,
      lifetime: 0,
      maxLifetime,
    });
  };

  const updateGeometry = () => {
    const positions = new Float32Array(particlesRef.current.length * 3);

    particlesRef.current.forEach((particle, i) => {
      positions[i * 3] = particle.position.x;
      positions[i * 3 + 1] = particle.position.y;
      positions[i * 3 + 2] = particle.position.z;
    });

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.attributes.position.needsUpdate = true;
  };

  if (!particleType) return null;

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

function getParticleColor(type: string | null): THREE.ColorRepresentation {
  switch (type) {
    case 'rain':
      return '#88ccff';
    case 'snow':
      return '#ffffff';
    case 'sparkles':
      return '#ffff99';
    case 'fog':
      return '#cccccc';
    default:
      return '#ffffff';
  }
}

function getSpawnRate(type: string, intensity: number): number {
  const baseRate = type === 'rain' ? 100 : type === 'snow' ? 50 : 30;
  return baseRate * intensity;
}

function getParticleVelocity(type: string): THREE.Vector3 {
  switch (type) {
    case 'rain':
      return new THREE.Vector3(0, -3, 0);
    case 'snow':
      return new THREE.Vector3(Math.random() * 0.1 - 0.05, -0.3, Math.random() * 0.1 - 0.05);
    case 'sparkles':
      return new THREE.Vector3(
        Math.random() * 0.1 - 0.05,
        Math.random() * 0.1 - 0.05,
        Math.random() * 0.1 - 0.05
      );
    case 'fog':
      return new THREE.Vector3(Math.random() * 0.05 - 0.025, 0.02, Math.random() * 0.05 - 0.025);
    default:
      return new THREE.Vector3(0, -1, 0);
  }
}

function getParticleLifetime(type: string): number {
  switch (type) {
    case 'rain':
      return 2;
    case 'snow':
      return 5;
    case 'sparkles':
      return 3;
    case 'fog':
      return 8;
    default:
      return 3;
  }
}
