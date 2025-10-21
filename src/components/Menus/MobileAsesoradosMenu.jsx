import React from "react";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import "../../scss/Menus/mobileAsesoradosMenu.scss";

export default function MobileAsesoradosMenu() {
  const navigate = useNavigate();
  const { user } = React.useContext(GeneralContext);
  return (
    <div id="mobile-asesorados-menu">
      <div
        className="menu-item--container"
        onClick={() => navigate("/asesorias/notificaciones")}
      >
        <i className="bi bi-bell-fill"></i>
      </div>
      <div
        className="menu-item--container"
        onClick={() => navigate("/asesorias/progreso")}
      >
        <i className="bi bi-rulers"></i>
      </div>

      <div
        className="menu-item--container home"
        onClick={() => navigate("/asesorias")}
      >
        <i className="bi bi-house-fill"></i>
      </div>
      <div
        className="menu-item--container"
        onClick={() => {
          if (
            user.membresia &&
            user.membresia !== "basica" &&
            user.membresia !== "sin_membresia"
          ) {
            navigate("/asesorias/rutinas-dietas");
          }
        }}
      >
        <i className="bi bi-file-earmark-fill"></i>
      </div>
      <div
        className="menu-item--container"
        onClick={() => {
          if (
            user.membresia &&
            user.membresia !== "basica" &&
            user.membresia !== "sin_membresia"
          ) {
            navigate("/asesorias/dudas");
          }
        }}
      >
        <i className="bi bi-chat-fill"></i>
      </div>
    </div>
  );
}
