/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import toast, { Toaster } from "react-hot-toast";
import MobileAsesoradosMenu from "../../components/Menus/MobileAsesoradosMenu";
import GymPhoto from "../../assets/imgs/pesas.png";
import DietaPhoto from "../../assets/imgs/dieta.png";
import "../../scss/Asesorias/asesoriasIndex.scss";

export default function AsesoriasIndex() {
  const navigate = useNavigate();
  const { loadUser, user, logOut } = React.useContext(GeneralContext);
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    if (!loadUser()) {
      navigate("/");
    }
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <Toaster />
      <div id="asesorias-index">
        <div className="first-row">
          <h3>
            Hola, {user.user.nombre.split(" ")[0]}{" "}
            <i
              className="bi bi-x-circle"
              onClick={() => {
                logOut();
                navigate("/");
              }}
            ></i>
          </h3>
          <i
            className="bi bi-arrow-left-circle-fill"
            onClick={() => navigate("/")}
          ></i>
        </div>
        <div className="opciones--container">
          <div
            className={`${
              !user.membresia ||
              user.membresia === "basica" ||
              user.membresia === "sin_membresia"
                ? "opcion-deshabilitada"
                : ""
            } opcion`}
            onClick={() => {
              if (
                user.membresia &&
                user.membresia !== "basica" &&
                user.membresia !== "sin_membresia"
              ) {
                navigate("dieta");
              } else {
                toast.error("No disponible para tu membresía");
              }
            }}
          >
            <img src={DietaPhoto} alt="Plato de comida" />
            <h3>Dieta</h3>
            <h2>Revisar</h2>
          </div>
          <div
            className={`${
              !user.membresia ||
              user.membresia === "basica" ||
              user.membresia === "sin_membresia"
                ? "opcion-deshabilitada"
                : ""
            } opcion`}
            onClick={() => {
              if (
                user.membresia &&
                user.membresia !== "basica" &&
                user.membresia !== "sin_membresia"
              ) {
                navigate("rutinas");
              } else {
                toast.error("No disponible para tu membresía");
              }
            }}
          >
            <img src={GymPhoto} alt="Pesas" />
            <h3>Ejercicio</h3>
            <h2>Iniciar</h2>
          </div>
        </div>
        <div className="accesos-faciles--container">
          <div className="item--container" onClick={() => navigate("progreso")}>
            <h3>Ver Progreso</h3>
            <i className="bi bi-graph-up-arrow"></i>
          </div>
          <div
            className={`${
              !user.membresia ||
              user.membresia === "basica" ||
              user.membresia === "sin_membresia"
                ? "item-deshabilitado"
                : ""
            } item--container`}
            onClick={() => {
              if (
                user.membresia &&
                user.membresia !== "basica" &&
                user.membresia !== "sin_membresia"
              ) {
                navigate("futuras-citas");
              } else {
                toast.error("No disponible para tu membresía");
              }
            }}
          >
            <h3>Futuras Citas</h3>
            <i className="bi bi-calendar-check"></i>
          </div>
          <div className="item--container" onClick={() => navigate("agregar-pesos")}>
            <h3>Agregar Pesos</h3>
            <i className="bi bi-node-plus"></i>
          </div>
          <div
            className={`${
              !user.membresia ||
              user.membresia === "basica" ||
              user.membresia === "sin_membresia"
                ? "item-deshabilitado"
                : ""
            } item--container`}
            onClick={() => {
              if (
                user.membresia &&
                user.membresia !== "basica" &&
                user.membresia !== "sin_membresia"
              ) {
                navigate("dudas");
              } else {
                toast.error("No disponible para tu membresía");
              }
            }}
          >
            <h3>Preguntas</h3>
            <i className="bi bi-chat-fill"></i>
          </div>
        </div>
      </div>
      {width < 550 ? <MobileAsesoradosMenu /> : null}
      {width >= 550 ? (
        <div id="overlay-computador">
          <h1>AUN NO DISPONIBLE SI NO ES EN CELULAR O TABLET</h1>
          <button onClick={() => navigate("/")}>VOLVER</button>
        </div>
      ) : null}
    </React.Fragment>
  );
}
