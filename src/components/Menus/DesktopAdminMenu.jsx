import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import "../../scss/Menus/desktopAdminMenu.scss";

export default function DesktopAdminMenu() {
  const { logOut } = React.useContext(GeneralContext);
  const navigate = useNavigate();
  const handleCerrarSesion = () => {
    logOut();
    navigate("/");
  };
  return (
    <div id="side-admin-menu--container">
      <h1>Admin Dashboard</h1>
      <div className="admin-menu-items--container">
        <Link className="menu-admin-item" to="/admin">
          <i className="bi bi-house-fill"></i>Inicio
        </Link>
        <Link className="menu-admin-item" to="/admin/dieta">
          <i className="bi bi-egg-fill"></i>Dietas
        </Link>
        <Link className="menu-admin-item" to="/admin/rutinas">
          <FitnessCenterIcon />
          Rutinas
        </Link>
        <Link className="menu-admin-item" to="/admin/estadisticas">
          <i className="bi bi-graph-up-arrow"></i>Estadisticas
        </Link>
        <Link className="menu-admin-item" to="/admin/usuarios">
          <i className="bi bi-people-fill"></i>Usuarios
        </Link>
        <Link className="menu-admin-item" to="/admin/citas">
          <i className="bi bi-ui-checks"></i>Citas
        </Link>
      </div>
      <div className="buttons--container">
        <button onClick={() => navigate("/")}>Volver</button>
        <button onClick={() => handleCerrarSesion()}>Cerrar Sesion</button>
      </div>
    </div>
  );
}
