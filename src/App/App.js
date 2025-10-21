import React from "react";
import { Route, Routes } from "react-router-dom";
import { GeneralProvider } from "../context/Index";
import Index from "../pages/Index";
import TiendaIndex from "../pages/Tienda/TiendaIndex";
import ProductoSolo from "../pages/Tienda/ProductoSolo";
import AllProducts from "../pages/Tienda/AllProducts";
import Perfil from "../pages/Tienda/Perfil";
import Carrito from "../pages/Tienda/Carrito";
import MisPedidos from "../pages/Tienda/MIsPedidos";
import SingleCategoria from "../pages/Tienda/SingleCategoria";
import Notificaciones from "../pages/Tienda/Notificaciones";
import Checkout from "../pages/Tienda/Checkout";
import EstadoPedido from "../pages/Tienda/EstadoPedido";
import AsesoriasIndex from "../pages/Asesorias/AsesoriasIndex";
import AsesoriasPreguntas from "../pages/Asesorias/AsesoriasPreguntas";
import NoRegistradoIndex from "../pages/Asesorias/NoRegistradoIndex";
import Rutinas from "../pages/Asesorias/Rutinas";
import Dieta from "../pages/Asesorias/Dieta";
import VerProgreso from "../pages/Asesorias/VerProgreso";
import FururasCitas from "../pages/Asesorias/FururasCitas";
import AgregarPesos from "../pages/Asesorias/AgregarPesos";
import AsesoriasNotificaciones from "../pages/Asesorias/AsesoriasNotificaciones";
import ImpresionDocumentos from "../pages/Asesorias/ImpresionDocumentos";
import Dudas from "../pages/Asesorias/Dudas";
import Auth from "../pages/Auth";
import Registro from "../pages/Asesorias/Registro";
import IndexAdmin from "../pages/Admin/IndexAdmin";
import DietasAdmin from "../pages/Admin/DietasAdmin";
import RutinasAdmin from "../pages/Admin/RutinasAdmin";
import EstadisticasAdmin from "../pages/Admin/EstadisticasAdmin";
import UsuariosAdmin from "../pages/Admin/UsuariosAdmin";
import CitasAdmin from "../pages/Admin/CitasAdmin";

function App() {
  return (
    <div className="App">
      <React.Fragment>
        {/* <BrowserRouter> */}
        <GeneralProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="auth" element={<Auth />} />
            <Route path="/tienda">
              <Route path="" element={<TiendaIndex />} />
              <Route path="productos">
                <Route path="" element={<AllProducts />} />
                <Route path=":id" element={<ProductoSolo />} />
              </Route>
              <Route path="categorias">
                <Route path="" element={<AllProducts />} />
                <Route path=":id" element={<SingleCategoria />} />
              </Route>
              <Route path="pedidos">
                <Route path="" element={<MisPedidos />} />
                <Route path=":id" element={<EstadoPedido />} />
              </Route>
              <Route path="perfil" element={<Perfil />} />
              <Route path="carrito" element={<Carrito />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="notificaciones" element={<Notificaciones />} />
            </Route>
            <Route path="asesorias">
              <Route path="no-registrado">
                <Route path="preguntas" element={<AsesoriasPreguntas />} />
                <Route path="index" element={<NoRegistradoIndex />} />
                <Route path="registro" element={<Registro />} />
              </Route>
              <Route path="" element={<AsesoriasIndex />} />
              <Route path="rutinas" element={<Rutinas />} />
              <Route path="dieta" element={<Dieta />} />
              <Route path="progreso" element={<VerProgreso />} />
              <Route path="futuras-citas" element={<FururasCitas />} />
              <Route path="agregar-pesos" element={<AgregarPesos />} />
              <Route path="notificaciones" element={<AsesoriasNotificaciones />} />
              <Route path="notificaciones" element={<AsesoriasNotificaciones />} />
              <Route path="rutinas-dietas" element={<ImpresionDocumentos />} />
              <Route path="dudas" element={<Dudas />} />
            </Route>
            <Route path="/admin">
              <Route path="" element={<IndexAdmin />} />
              <Route path="dieta" element={<DietasAdmin />} />
              <Route path="rutinas" element={<RutinasAdmin />} />
              <Route path="estadisticas" element={<EstadisticasAdmin />} />
              <Route path="usuarios" element={<UsuariosAdmin />} />
              <Route path="citas" element={<CitasAdmin />} />
            </Route>
          </Routes>
        </GeneralProvider>
        {/* </BrowserRouter> */}
      </React.Fragment>
    </div>
  );
}

export default App;
