import classes from "./Stair.module.css";

interface StairProps {
  className?: string;
}

const Stair = ({ className }: StairProps) => {
  return (
    <div className={`${classes.stair} ${className ?? ""}`}>

      {/* Steps */}
      <div className={classes.steps}></div>

      {/* Left Railing */}
      <div className={classes.leftRail}></div>

      {/* Right Railing */}
      <div className={classes.rightRail}></div>

    </div>
  );
};

export default Stair;