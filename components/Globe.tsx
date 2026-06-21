'use client';

import { useRef, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import type { CountryGroup } from '@/lib/types';

// react-globe.gl wraps three.js and touches the DOM directly, so it must
// never be server-rendered.
const GlobeGL = dynamic(() => import('react-globe.gl'), { ssr: false });

interface GlobeProps {
  countries: CountryGroup[];
  onSelectCountry: (country: CountryGroup) => void;
}

export default function Globe({ countries, onSelectCountry }: GlobeProps) {
  const globeRef = useRef<any>();
  const [dimensions, setDimensions] = useState({ width: 800, height: 800 });

  useEffect(() => {
    function updateSize() {
      const size = Math.min(window.innerWidth, window.innerHeight - 160);
      setDimensions({ width: size, height: size });
    }
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    // Gentle ambient rotation until the visitor takes the wheel.
    const globe = globeRef.current;
    if (!globe) return;
    const controls = globe.controls();
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.4;
    controls.enableZoom = true;
  }, []);

  function handlePointClick(point: object) {
    const country = point as CountryGroup;
    const globe = globeRef.current;
    if (globe) {
      globe.controls().autoRotate = false;
      globe.pointOfView({ lat: country.lat, lng: country.lng, altitude: 1.6 }, 1200);
    }
    onSelectCountry(country);
  }

  return (
    <div className="flex items-center justify-center">
      <GlobeGL
        ref={globeRef}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        atmosphereColor="#C98A3E"
        atmosphereAltitude={0.18}
        pointsData={countries}
        pointLat="lat"
        pointLng="lng"
        pointColor={() => '#E0A85C'}
        pointAltitude={0.01}
        pointRadius={(d: any) => Math.min(0.4, 0.12 + d.channelCount * 0.015)}
        pointLabel={(d: any) => `${d.name} — ${d.channelCount} channel${d.channelCount === 1 ? '' : 's'}`}
        onPointClick={handlePointClick}
      />
    </div>
  );
}
