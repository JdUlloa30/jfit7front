import React from "react";
import { useNavigate } from "react-router-dom";
import "../../scss/Menus/mobileTiendaMenu.scss";

export default function MobileTiendaMenu() {
  const navigate = useNavigate();
  return (
    <div id="mobile-tienda-menu">
      <div
        className="menu-item--container"
        onClick={() => navigate("/tienda/notificaciones")}
      >
        <i className="bi bi-bell-fill"></i>
      </div>
      <div
        className="menu-item--container"
        onClick={() => navigate("/tienda/pedidos")}
      >
        <i className="bi bi-box-seam-fill"></i>
      </div>

      <div className="menu-item--container home" onClick={() => navigate("/tienda")}>
        <i className="bi bi-house-fill"></i>
      </div>
      <div
        className="menu-item--container"
        onClick={() => navigate("/tienda/carrito")}
      >
        <i className="bi bi-basket2-fill"></i>
      </div>
      <div
        className="menu-item--container"
        onClick={() => navigate("/tienda/perfil")}
      >
        <i className="bi bi-person-circle"></i>
      </div>
    </div>
  );
}
