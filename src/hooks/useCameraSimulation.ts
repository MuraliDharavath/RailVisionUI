import { useEffect } from "react";
import { useCameraContext } from "../context/CameraProvider";

const getDensity = (people: number) => {
  if (people < 35) return "Low";
  if (people < 70) return "Medium";
  return "High";
};

const getRisk = (density: string) => {
  switch (density) {
    case "High":
      return "High";
    case "Medium":
      return "Medium";
    default:
      return "Low";
  }
};

export const useCameraSimulation = () => {

  const { cameras, setCameras } = useCameraContext();

  useEffect(() => {

    const interval = setInterval(() => {

      setCameras((previous) =>

        previous.map((camera) => {

          const people = Math.floor(Math.random() * 100);

          const density = getDensity(people);

          return {

            ...camera,

            peopleCount: people,

            density,

            risk: getRisk(density),

            motion: Math.random() > 0.5 ? "Moving" : "Static",

          };

        })

      );

    }, 3000);

    return () => clearInterval(interval);

  }, [setCameras]);

};