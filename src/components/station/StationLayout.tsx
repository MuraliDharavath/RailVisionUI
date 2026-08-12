import { Paper } from "@mantine/core";
import { useEffect, useRef, useState } from "react";
import classes from "./StationLayout.module.css";
import StationBuilding from "./StationBuilding/StationBuilding";
import PlatformCamera from "./Camera/PlatformCamera";
import Camera from "./Camera/Camera";
import KPISection from "../dashboard/KPISection/KPISection";
import { useCameraContext } from "../../context/CameraProvider";
import BottomStationBuilding from "./BottomStationBuilding/BottomStationBuilding";
import Guard from "./Guard/Guard";
import { guards } from "../../data/guards";
import LiveCamera from "./LiveCamera/LiveCamera";

import FobStairs from "./FobStairs/FobStairs"; 

// STATION DATA
const stationLayout = [
  {
    platform: "PLATFORM 1",
    tracks: [1, 2],
  },
  {
    platform: "PLATFORM 2 & 3",
    tracks: [3, 4],
  },
  {
    platform: "PLATFORM 4 & 5",
    tracks: [5, 6],
  },
  {
    platform: "PLATFORM 6 & 7",
    tracks: [7, 8],
  },
  {
    platform: "PLATFORM 8 & 9",
    tracks: [9, 10],
  },
  {
    platform: "PLATFORM 10",
    tracks: [],
  },
];


// PLATFORM CAMERA CLASSES

const leftCameraClasses = [
  classes.platform1Left,
  classes.platform2Left,
  classes.platform3Left,
  classes.platform4Left,
  classes.platform5Left,
  classes.platform6Left,
];

const rightCameraClasses = [
  classes.platform1Right,
  classes.platform2Right,
  classes.platform3Right,
  classes.platform4Right,
  classes.platform5Right,
  classes.platform6Right,
];



// STATION LAYOUT

const StationLayout = () => {

  const { cameras } = useCameraContext();

  // FULLSCREEN

  const stationMapRef = useRef<HTMLDivElement>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);


  // FULLSCREEN CHANGE LISTENER

  useEffect(() => {

    const handleFullscreenChange = () => {
      const fullscreenElement = document.fullscreenElement;
      setIsFullscreen(
        fullscreenElement === stationMapRef.current
      );
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  // ENTER / EXIT FULLSCREEN


  const toggleFullscreen = async () => {

    try {

      if (!document.fullscreenElement) {

        await stationMapRef.current?.requestFullscreen();

      } else {

        await document.exitFullscreen();

      }

    } catch (error) {

      console.error(
        "Fullscreen error:",
        error
      );

    }

  };


  return (

    //STATION CONTAINER 
    <Paper className={classes.container}>
      <div className={classes.stationOverview}>
        <div className={classes.kpiWrapper}>
          <KPISection />
        </div>

        <div
          ref={stationMapRef}
          className={`${classes.fullscreenStation} ${
            isFullscreen
              ? classes.fullscreenActive
              : ""
          }`}
        >

          <div className={classes.topBuilding}>

            <StationBuilding 
            onFullscreen={toggleFullscreen}
            isFullscreen={isFullscreen}
   />

          </div>


         

          <div
            id="station-map"
            className={classes.stationTracks}
          >
            <div
              className={`${classes.fob} ${classes.fobLeft}`}
            >
              <Camera
                camera={cameras[5]}
                className={classes.fob1Camera}
                rotation={90}
              />
              <div className={classes.fobLabel}>
                FOOT OVER BRIDGE 1
              </div>
            </div>


            <div
              className={`${classes.fob} ${classes.fobCenter}`}
            >
              <Camera
                camera={cameras[10]}
                className={classes.fob2Camera}
                rotation={-90}
              />
              <div className={classes.fobLabel}>
                FOOT OVER BRIDGE 2
              </div>
            </div>


            <div
              className={`${classes.fob} ${classes.fobRight}`}
            >

              <Camera
                camera={cameras[16]}
                className={classes.fob3Camera}
                rotation={90}
              />

              <div className={classes.fobLabel}>
                FOOT OVER BRIDGE 3
              </div>

            </div>


            {/* =================================================
                PLATFORMS
            ================================================= */}

            {stationLayout.map((section, index) => (

              <div
                key={index}
                className={classes.platformSection}
              >


                {/* ================= PLATFORM ================= */}

                <div className={classes.platform}>
                   
                   

  <FobStairs position="30%" />
<FobStairs position="55%" />
<FobStairs position="80%" />

                  {/* Platform Cameras */}

                  <PlatformCamera
                    leftCameraIndex={
                      index === 2 || index === 5
                        ? -1
                        : index * 2 + 6
                    }

                    rightCameraIndex={
                      index === 0
                        ? -1
                        : index * 2 + 7
                    }

                    leftClass={
                      leftCameraClasses[index]
                    }

                    rightClass={
                      rightCameraClasses[index]
                    }
                  />


                  {/* Guard */}

                  <Guard
                    guard={guards[index]}
                  />


                  {/* Platform Label */}

                  <div
                    className={classes.platformTitle}
                  >
                    {section.platform}
                  </div>

                  {/* Top Safety Line */}

                  {index !== 0 && (
                    <div
                      className={
                        classes.safetyLineTop
                      }
                    />
                  )}

                  {/* Bottom Safety Line */}

                  {index !== stationLayout.length - 1 && (
                    <div
                      className={
                        classes.safetyLineBottom
                      }
                    />
                  )}
                </div>

                {/* =================================================
                    TRACKS
                ================================================= */}
                {section.tracks.map((track) => (
                  <div
                    key={track}
                    className={classes.track}
                  >
                    {/* Top Rail */}
                    <div
                      className={classes.topRail}
                    />
                    {/* Sleepers */}
                    <div
                      className={classes.sleepers}
                    />

                    {/* Bottom Rail */}

                    <div
                      className={classes.bottomRail}
                    />
                    {/* Track Label */}

                    <div
                      className={classes.trackLabel}
                    >
                      TRACK {track}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className={classes.bottomBuilding}>
            <BottomStationBuilding />
          </div>
        </div>
      </div>
      <div
        id="live-cameras"
        className={classes.liveCameraArea}
      >
        <LiveCamera />
      </div>
    </Paper>
  );
};


export default StationLayout;