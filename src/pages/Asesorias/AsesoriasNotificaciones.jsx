/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import toast, { Toaster } from "react-hot-toast";
import Logo from "../../assets/imgs/logoOriginal.png";
import MobileAsesoradosMenu from "../../components/Menus/MobileAsesoradosMenu";
import "../../scss/Tienda/notificaciones.scss";

export default function AsesoriasNotificaciones() {
  const navigate = useNavigate();
  const { user, loadUser } = React.useContext(GeneralContext);
  const [width, setWidth] = React.useState(window.innerWidth);
  const [notificaciones, setNotificaciones] = React.useState([]);
  const cargarNotificaciones = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "notificacion/user/",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
    toast.promise(
      axios.request(config).then((response) => {
        setNotificaciones(response.data.notificaciones);
      }),
      {
        loading: "Cargando Notificaciones...",
        success: "Notificaciones Cargadas",
        error: (err) => `${err.response.data.msg}`,
      }
    );
  };

  React.useEffect(() => {
    if (!loadUser()) {
      navigate("/");
    } else {
      cargarNotificaciones();
    }
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="notificaciones">
        <div className="cabecera">
          <h2>Notificaciones</h2>
        </div>
        {notificaciones.map((notificacion, index) => {
          return (
            <div key={index} className="notificaciones--box">
              <div className="left">
                <img src={Logo} alt="logo web" />
              </div>
              <div className="right">
                <h3>{notificacion.asunto}</h3>
                <p>{notificacion.contenido} </p>
              </div>
            </div>
          );
        })}
      </div>
      <Toaster />
      {width < 550 ? <MobileAsesoradosMenu /> : null}
    </React.Fragment>
  );
}
