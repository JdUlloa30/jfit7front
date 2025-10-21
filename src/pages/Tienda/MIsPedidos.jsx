import React from "react";
import MobileTiendaMenu from "../../components/Menus/MobileTiendaMenu";
import Pedidos from "../../assets/jsons/pedidos.json";
import "../../scss/Tienda/misPedidos.scss";

export default function MisPedidos() {
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  const cargarPedidos = () => {
    setPedidos(Pedidos);
  };
  const [pedidos, setPedidos] = React.useState([]);
  React.useEffect(() => {
    cargarPedidos();
  }, []);
  return (
    <React.Fragment>
      <div id="mis-pedidos">
        <div className="cabecera">
          <h2>Mis Pedidos</h2>
          <div className="headers--container">
            <h3>Pedido</h3>
            <h3>Total/Estado</h3>
          </div>
        </div>
        <div className="pedidos--container">
          {pedidos.map((pedido, index) => {
            return (
              <React.Fragment key={index}>
                <div className="pedido--box" key={index}>
                  <div className="left">
                    <h3>Pedido #{pedido.id_pedido}</h3>
                    <p>{pedido.fecha}</p>
                  </div>
                  <div className="right">
                    <h3>$ {pedido.total}</h3>
                    <p
                      style={{
                        color:
                          pedido.estado === "cancelado"
                            ? "red"
                            : pedido.estado === "pendiente"
                            ? "orange"
                            : pedido.estado === "entregado"
                            ? "green"
                            : pedido.estado === "en camino"
                            ? "blue"
                            : "black",
                      }}
                    >
                      {pedido.estado}
                    </p>
                  </div>
                </div>
                {index !== pedidos.length - 1 && <hr />}
              </React.Fragment>
            );
          })}
        </div>
      </div>
      {width < 550 ? <MobileTiendaMenu /> : null}
    </React.Fragment>
  );
}
