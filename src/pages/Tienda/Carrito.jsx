import React from "react";
import MobileTiendaMenu from "../../components/Menus/MobileTiendaMenu";
import Sarms1 from "../../assets/imgs/sarms1.png";
import Sarms2 from "../../assets/imgs/sarms2.png";
import Proteina1 from "../../assets/imgs/proteina1.png";
import CarritoJSON from "../../assets/jsons/carrito.json";
import "../../scss/Tienda/carrito.scss";

export default function Carrito() {
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  const cargarCarrito = () => {
    let auxProds = CarritoJSON.productos;
    auxProds = auxProds.map((producto) => {
      return {
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: producto.cantidad,
        img:
          producto.nombre === "Science Sarms 1"
            ? Sarms1
            : producto.nombre === "Science Sarms 2"
            ? Sarms2
            : Proteina1,
      };
    });
    let auxCarrito = CarritoJSON;
    auxCarrito.productos = auxProds;
    setCarrito(auxCarrito);
  };
  const [carrito, setCarrito] = React.useState({ productos: [] });
  React.useEffect(() => {
    cargarCarrito();
  }, []);
  return (
    <React.Fragment>
      <div id="carrito">
        <div className="cabecera">
          <h2>Carrito</h2>
        </div>
        <div className="content--container">
          {carrito.productos ? (
            <div className="productos-section--container">
              <div className="productos--container">
                {carrito.productos.map((producto, index) => {
                  return (
                    <React.Fragment key={index}>
                      <div key={index} className="producto--box">
                        <div className="left">
                          <img src={producto.img} alt="producto" />
                        </div>
                        <div className="right">
                          <h3>{producto.nombre}</h3>
                          <div className="last-row--container">
                            <div className="info--container">
                              <p className="precio--oferta">
                                ${`Precio: ${producto.precio}`}
                              </p>
                              <p className="cantidad">{`Cantidad: ${producto.cantidad}`}</p>
                            </div>
                            <button className="btn--quitar">
                              <i className="bi bi-x-circle-fill"></i>Quitar
                            </button>
                          </div>
                        </div>
                      </div>
                      {index !== carrito.productos.length - 1 ? <hr /> : <></>}
                    </React.Fragment>
                  );
                })}
              </div>
              <div className="total--container">
                <div className="total--box">
                  <p>Total:</p>
                  <p>{`$${carrito.total}`}</p>
                </div>
                <button className="btn--comprar">Finalizar Compra</button>
              </div>
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>
      {width < 550 ? <MobileTiendaMenu /> : null}
    </React.Fragment>
  );
}
