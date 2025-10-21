import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import Prods from "../../assets/jsons/products.json";
import Sarms1 from "../../assets/imgs/sarms1.png";
import Sarms2 from "../../assets/imgs/sarms2.png";
import Proteina1 from "../../assets/imgs/proteina1.png";
import Regreso from "../../assets/imgs/regreso.png";
import MobileTiendaMenu from "../../components/Menus/MobileTiendaMenu";
import "../../scss/Tienda/productoSolo.scss";

export default function ProductoSolo() {
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  const cargarProducto = () => {
    let prod = Prods.filter((prod) => prod.id === id);
    prod[0].img =
      prod[0].nombre === "Science Sarms 1"
        ? Sarms1
        : prod[0].nombre === "Science Sarms 2"
        ? Sarms2
        : Proteina1;
    return prod[0];
  };
  const agregarCarrito = () => {
    console.log("Agregado al carrito");
    // navigate("/tienda")
  };
  const navigate = useNavigate();
  const { id } = useParams();
  const prod = cargarProducto();
  const [cantidad, setCantidad] = React.useState(1);
  const [total, setTotal] = React.useState(prod.precio * cantidad);
  const [envio, setEnvio] = React.useState("Normal");
  return (
    <React.Fragment>
      <div id="producto-solo">
        <div className="primera-fila--container">
          <img
            src={Regreso}
            onClick={() => navigate("/tienda")}
            className="regreso"
            alt={`flecha de regreso`}
          />
          <img src={prod.img} alt={`imagen producto ${prod.nombre}`} />
        </div>
        <div className="segunda-fila--container">
          <div className="header--container">
            <h2>{prod.nombre}</h2>
            <p>{prod.descripcion}</p>
          </div>
          <div className="choosers--container">
            <div className="choose--container">
              <h3>Precio</h3>
              <p>${prod.precio}</p>
            </div>
            <div className="choose--container">
              <h3>Cantidad</h3>
              <select
                value={cantidad}
                onChange={(e) => {
                  setCantidad(e.target.value);
                  setTotal(e.target.value * prod.precio);
                }}
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3 </option>
                <option value="4">4</option>
                <option value="5">5 </option>
                <option value="6">6</option>
                <option value="7">7 </option>
                <option value="8">8</option>
                <option value="9">9 </option>
                <option value="10">10</option>
              </select>
            </div>
            <div className="choose--container">
              <h3>Envio</h3>
              <select
                value={envio}
                onChange={(e) => {
                  setEnvio(e.target.value);
                  e.target.value === "Normal"
                    ? setTotal(cantidad * prod.precio)
                    : setTotal(cantidad * prod.precio + 2);
                }}
              >
                <option value="Normal">Normal</option>
                <option value="Expres">Express</option>
              </select>
            </div>
            <div className="choose--container">
              <h3>Total</h3>
              <p>${total}</p>
            </div>
          </div>
          <div className="botones--container">
            <button onClick={() => agregarCarrito()}>ORDENAR </button>
          </div>
        </div>
      </div>
      {width < 550 ? <MobileTiendaMenu /> : null}
    </React.Fragment>
  );
}
