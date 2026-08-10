import Camera from "./Camera";
import { useCameraContext } from "../../../context/CameraProvider";

interface PlatformCameraProps {
  leftCameraIndex: number;
  rightCameraIndex: number;
  leftClass: string;
  rightClass: string;
}

const PlatformCamera = ({
  leftCameraIndex,
  rightCameraIndex,
  leftClass,
  rightClass,
}: PlatformCameraProps) => {

  const { cameras } = useCameraContext();

  return (
    <>
      {/* Left Camera */}
      {leftCameraIndex >= 0 && (
        <Camera
          camera={cameras[leftCameraIndex]}
          className={leftClass}
        />
      )}

      {/* Right Camera */}
      {rightCameraIndex >= 0 && (
        <Camera
          camera={cameras[rightCameraIndex]}
          className={rightClass}
          rotation={-180}
        />
      )}
    </>
  );
};

export default PlatformCamera;