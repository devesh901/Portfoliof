/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  varying vec2 vUv;

  // Simplex 2D noise
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
      dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 a0 = x - floor(x + 0.5);
    vec3 g = h - a0;
    vec3 l = 1.79284291400159 - 0.85373472095314 * ( a0*a0 + g*g );
    vec3 r = (x *  a0 + h * g) * l;
    vec3 res = 130.0 * m * r;
    return res.x;
  }

  void main() {
    vec2 uv = vUv;
    float time = uTime * 0.15;
    
    // Create multiple layers of noise for the "Aura" effect
    float n1 = snoise(uv * 1.5 + time);
    float n2 = snoise(uv * 2.5 - time * 0.4 + uMouse * 0.3);
    float n3 = snoise(uv * 1.0 + time * 0.6);
    
    float combined = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;
    
    // Colors inspired by the reference site (Emerald, Cyan, Deep Violet)
    vec3 color1 = vec3(0.06, 0.8, 0.4); // Emerald
    vec3 color2 = vec3(0.1, 0.4, 0.9);  // Blue
    vec3 color3 = vec3(0.4, 0.1, 0.8);  // Violet
    
    vec3 finalColor = mix(color1, color2, combined + 0.5);
    finalColor = mix(finalColor, color3, n3 * 0.5 + 0.5);
    
    // Darken based on distance from center to create depth
    float dist = distance(uv, vec2(0.5)) * 1.2;
    finalColor *= (1.0 - dist * 0.6);
    
    // Add a very dark base
    vec3 baseBg = vec3(0.02, 0.02, 0.02);
    finalColor = mix(baseBg, finalColor, max(0.0, combined * 0.35 + 0.15));
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

const FluidMesh = () => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { size } = useThree();
  
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(size.width, size.height) },
    uMouse: { value: new THREE.Vector2(0, 0) },
  }), [size]);

  useFrame((state) => {
    const { clock, mouse } = state;
    const material = meshRef.current.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value = clock.getElapsedTime();
    material.uniforms.uMouse.value.lerp(mouse, 0.05);
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
};

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#0a0a0a] overflow-hidden">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <FluidMesh />
      </Canvas>
      <div className="absolute inset-0 noise-bg opacity-20 pointer-events-none" />
    </div>
  );
}
