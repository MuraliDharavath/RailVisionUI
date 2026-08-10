import classes from "./RealCamera.module.css";

const RealCamera = () => {
  return (
    <div className={classes.wrapper}>

      {/* ================= WALL PLATE ================= */}

      <div className={classes.wallPlate}>
        <span className={classes.screw1}></span>
        <span className={classes.screw2}></span>
        <span className={classes.screw3}></span>
        <span className={classes.screw4}></span>
      </div>

      {/* ================= ARM ================= */}

      <div className={classes.arm}></div>

      {/* ================= ROTATING JOINT ================= */}

      <div className={classes.joint}></div>

      {/* ================= CAMERA ================= */}

      <div className={classes.camera}>

        {/* Hood */}
        <div className={classes.hood}></div>

        {/* Inner Hood */}
        <div className={classes.hoodInner}></div>

        {/* Main Body */}
        <div className={classes.body}>

          {/* Brand Strip */}
          <div className={classes.brandStrip}></div>

          {/* Front Face */}
          <div className={classes.front}>

            {/* IR LED Ring */}
            <div className={classes.irRing}>

              {/* Camera Lens */}
              <div className={classes.lens}>
                <div className={classes.glass}></div>
              </div>

            </div>

            {/* Front Screws */}
            <span className={classes.frontScrew1}></span>
            <span className={classes.frontScrew2}></span>
            <span className={classes.frontScrew3}></span>
            <span className={classes.frontScrew4}></span>

            {/* Status LED */}
            <span className={classes.statusLed}></span>

          </div>

          {/* Bottom Housing */}
          <div className={classes.bottomHousing}></div>

        </div>

      </div>

    </div>
  );
};

export default RealCamera;