import React from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../assets/imgs/logoOriginal.png";
import MobileTiendaMenu from "../../components/Menus/MobileTiendaMenu";
import Notis from "../../assets/jsons/notificaciones.json";
import "../../scss/Tienda/notificaciones.scss";

export default function Notificaciones() {
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  const cargarNotificaciones = () => {
    setNotificaciones(Notis);
  };
  const navigate = useNavigate();
  const [notificaciones, setNotificaciones] = React.useState([]);
  React.useEffect(() => {
    cargarNotificaciones();
  }, []);
  return (
    <React.Fragment>
      <div id="notificaciones">
        <div className="cabecera">
          <h2>Notificaciones</h2>
        </div>
        {notificaciones.map((notificacion, index) => {
          return (
            <div
              key={index}
              className="notificaciones--box"
              onClick={() => navigate(`/tienda/pedidos/${notificacion.id_pedido}`)}
            >
              <div className="left">
                <img src={Logo} alt="logo web" />
              </div>
              <div className="right">
                <h3>{notificacion.asunto}</h3>
                <p>{`${notificacion.contenido} click en la notificacion para ver más`}</p>
              </div>
            </div>
          );
        })}
      </div>
      {width < 550 ? <MobileTiendaMenu /> : null}
    </React.Fragment>
  );
}
