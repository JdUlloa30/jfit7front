import React from "react";
import DesktopAdminMenu from "../../components/Menus/DesktopAdminMenu";
import "../../scss/Admin/index.scss";

export default function IndexAdmin() {
  return (
    <div id="admin--container">
      <DesktopAdminMenu />
      <div id="admin-index--container">
        <h1>Index</h1>
        <h3>Explicacion de que se hace en cada parte, pequeña introduccion</h3>
      </div>
    </div>
  );
}
