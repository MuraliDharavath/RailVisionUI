import { useCameraContext } from "../../../context/CameraProvider";
import classes from "./LiveCamera.module.css";

const LiveCamera = () => {
  const { cameras } = useCameraContext();

  // Use first 19 cameras
  const liveCameras = cameras.slice(0, 19);

  return (
    <section 
    id="live-cameras"
    className={classes.section}>
      {/* Header */}
      <div className={classes.header}>
        <div>
          <h2 className={classes.title}>Live Cameras</h2>
          <p className={classes.subtitle}>
            Real-time station surveillance
          </p>
        </div>

        <div className={classes.liveStatus}>
          <span className={classes.liveDot}></span>
          LIVE
        </div>
      </div>

      {/* Camera Scroller */}
      <div className={classes.viewport}>

        <div className={classes.track}>

          {/* First set */}
          {liveCameras.map((camera) => (
            <div
              key={`first-${camera.id}`}
              className={classes.cameraCard}
            >
              <div className={classes.cameraHeader}>
                <span>{camera.name}</span>

                <span
                  className={
                    camera.status === "Online"
                      ? classes.online
                      : classes.offline
                  }
                >
                  ● {camera.status}
                </span>
              </div>

              <div className={classes.cameraPreview}>
                <div className={classes.cameraIcon}>
                  📹
                </div>

                <span className={classes.cameraNumber}>
                  {camera.name}
                </span>
              </div>

              <div className={classes.cameraInfo}>
                <span>
                  👥 {camera.peopleCount}
                </span>

                <span>
                  {camera.density}
                </span>

                <span>
                  {camera.risk}
                </span>
              </div>
            </div>
          ))}

          {/* Duplicate set for seamless loop */}
          {liveCameras.map((camera) => (
            <div
              key={`second-${camera.id}`}
              className={classes.cameraCard}
            >
              <div className={classes.cameraHeader}>
                <span>{camera.name}</span>

                <span
                  className={
                    camera.status === "Online"
                      ? classes.online
                      : classes.offline
                  }
                >
                  ● {camera.status}
                </span>
              </div>

              <div className={classes.cameraPreview}>
                <div className={classes.cameraIcon}>
                  📹
                </div>

                <span className={classes.cameraNumber}>
                  {camera.name}
                </span>
              </div>

              <div className={classes.cameraInfo}>
                <span>
                  👥 {camera.peopleCount}
                </span>

                <span>
                  {camera.density}
                </span>

                <span>
                  {camera.risk}
                </span>
              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default LiveCamera;



