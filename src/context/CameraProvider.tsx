import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import { cameras as initialCameras, type CameraData } from "../data/cameras";

interface CameraContextType {
  cameras: CameraData[];
  setCameras: React.Dispatch<React.SetStateAction<CameraData[]>>;
}

const CameraContext = createContext<CameraContextType | null>(null);

export const CameraProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [cameras, setCameras] = useState(initialCameras);

  return (
    <CameraContext.Provider
      value={{
        cameras,
        setCameras,
      }}
    >
      {children}
    </CameraContext.Provider>
  );
};

export const useCameraContext = () => {
  const context = useContext(CameraContext);

  if (!context) {
    throw new Error(
      "useCameraContext must be used inside CameraProvider"
    );
  }

  return context;
};