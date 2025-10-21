import React from "react";
import MobileAsesoradosMenu from "../../components/Menus/MobileAsesoradosMenu";
import "../../scss/Asesorias/dudas.scss";

export default function Dudas() {
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="dudas">
        <div className="cabecera">
            <h2>Preguntas</h2>
        </div>
      </div>
      {width < 550 ? <MobileAsesoradosMenu /> : null}
    </React.Fragment>
  );
}
