import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import { CanvasLoader } from "../components/CanvasLoader";
import { Rings } from "../components/Rings";
import { educationData } from "../constants";

export const Education = () => {
  return (
    <section id="education" className="c-space my-20">
      <div className="w-full text-white-600">
        <h3 className="head-text">My Education</h3>

        <div className="education-container">
          <div className="education-canvas">
            <Canvas>
              <ambientLight intensity={3} />
              <directionalLight position={[5, 5, 5]} intensity={1} />

              <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />

              <Suspense fallback={<CanvasLoader />}>
                <Rings position={[0, 0, 0]} />
              </Suspense>
            </Canvas>
          </div>

          <div className="education-content">
            <div className="px-2.5 py-5 sm:px-5 sm:py-10">
              {educationData.map(
                ({ id, institution, degree, duration, icon, coursework }) => (
                  <div
                    key={id}
                    className="education-content_container group"
                  >
                    <div className="flex h-full flex-col items-center justify-start py-2">
                      <div className="education-content_logo">
                        <img
                          src={icon}
                          alt={institution}
                          className="size-full"
                        />
                      </div>

                      <div className="education-content_bar" />
                    </div>

                    <div className="px-2.5 py-5 sm:p-5">
                      <p className="font-bold text-white-800">
                        {institution}
                      </p>

                      <p className="mb-3 text-sm">
                        {degree} &bull; {duration}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {coursework.map((course) => (
                          <span key={course} className="education-chip">
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
