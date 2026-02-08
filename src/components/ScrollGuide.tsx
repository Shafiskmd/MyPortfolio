import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useCallback, useEffect, useState } from "react";

import { Developer } from "./Developer";

const STORAGE_KEY = "scroll-guide-dismissed";

type AnimationName = "idle" | "salute" | "clapping" | "victory";

interface SectionConfig {
  id: string;
  animation: AnimationName;
  text: string;
}

const SECTIONS: SectionConfig[] = [
  { id: "hero", animation: "idle", text: "Hey! Scroll down to explore" },
  { id: "about", animation: "salute", text: "Let me introduce myself!" },
  { id: "projects", animation: "clapping", text: "Check out my projects!" },
  { id: "work", animation: "victory", text: "My professional journey" },
  { id: "education", animation: "idle", text: "My academic background" },
  { id: "contact", animation: "salute", text: "Let's get in touch!" },
];

export const ScrollGuide = () => {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  const [currentSection, setCurrentSection] = useState<SectionConfig>(
    SECTIONS[0]
  );

  const handleDismiss = useCallback(() => {
    setDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (dismissed) return;

    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setCurrentSection(section);
            }
          });
        },
        { threshold: 0.3 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className="scroll-guide">
      <div className="scroll-guide-bubble" key={currentSection.id}>
        <button
          className="scroll-guide-dismiss"
          onClick={handleDismiss}
          aria-label="Dismiss guide"
        >
          &times;
        </button>
        {currentSection.text}
      </div>

      <div className="scroll-guide-canvas">
        <Canvas camera={{ position: [0, 0, 5], fov: 35 }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />

          <Suspense fallback={null}>
            <group scale={1.6} position={[0, -2.6, 0]}>
              <Developer animationName={currentSection.animation} />
            </group>
          </Suspense>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate={false}
          />
        </Canvas>
      </div>
    </div>
  );
};
