import React from "react";
import MobileTiendaMenu from "../../components/Menus/MobileTiendaMenu";
import "../../scss/Tienda/estadoPedido.scss";

export default function EstadoPedido() {
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="estado-pedido">
        <h1>Estado pedido</h1>
      </div>
      {width < 550 ? <MobileTiendaMenu /> : null}
    </React.Fragment>
  );
}
