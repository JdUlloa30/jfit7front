/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GeneralContext } from "../../context/Index";
import toast, { Toaster } from "react-hot-toast";
import MobileAsesoradosMenu from "../../components/Menus/MobileAsesoradosMenu";
import "../../scss/Asesorias/futurasCitas.scss";

export default function FururasCitas() {
  const navigate = useNavigate();
  const { loadUser, user } = React.useContext(GeneralContext);
  const [width, setWidth] = React.useState(window.innerWidth);
  const [citas, setCitas] = React.useState({ citas: [] });
  const [citasFiltradas, setCitasFiltradas] = React.useState("1");
  const [popUpSolicitarCita, setPopUpSolicitarCita] = React.useState(false);
  const nombre = "Josue Ulloa";
  const [fecha, setFecha] = React.useState("");
  const [motivo, setMotivo] = React.useState("");

  const cargarCitas = () => {
    console.log(process.env.REACT_APP_BACKEND_URI)
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "cita/user",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
    toast.promise(
      axios.request(config).then((response) => {
        setCitas(response.data);
      }),
      {
        loading: "Cargando Citas...",
        success: "Citas Cargadas",
        error: (err) => `${err.response.data.msg}`,
      }
    );
  };
  React.useEffect(() => {
    if (!loadUser()) {
      navigate("/");
    } else {
      cargarCitas();
    }
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      <div id="futuras-citas">
        <div className="first-row">
          <h2>Futuras Citas</h2>
          <select
            value={citasFiltradas}
            onChange={(e) => setCitasFiltradas(e.target.value)}
          >
            <option value="1">Pendientes</option>
            <option value="2">Atendidas</option>
            <option value="3">Todas</option>
          </select>
        </div>
        <hr />
        <div className="citas--container">
          {citasFiltradas === "1"
            ? citas.citas
                .filter((cita) => cita.estado === "Pendiente")
                .map((cita) => {
                  let fecha = new Date(cita.fecha);
                  let dia = fecha.getDate();
                  let mes = fecha.getMonth() + 1;
                  let year = fecha.getFullYear();
                  let hora = fecha.getHours();
                  let minutos = fecha.getMinutes();
                  return (
                    <div className="cita" key={cita._id}>
                      <div className="cita--header">
                        <h3>{cita.nombre}</h3>
                        <p>{`${dia}/${mes}/${year} ${hora}:${minutos}`}</p>
                      </div>
                      <div className="cita--body">
                        <p className="descripcion">{cita.descripcion}</p>
                        <p
                          className={
                            cita.estado === "Atendida"
                              ? "atendida"
                              : cita.estado === "Pendiente"
                              ? "pendiente"
                              : ""
                          }
                        >
                          {cita.estado}
                        </p>
                      </div>
                    </div>
                  );
                })
            : citasFiltradas === "2"
            ? citas.citas
                .filter((cita) => cita.estado === "Atendida")
                .map((cita) => {
                  let fecha = new Date(cita.fecha);
                  let dia = fecha.getDate();
                  let mes = fecha.getMonth() + 1;
                  let year = fecha.getFullYear();
                  let hora = fecha.getHours();
                  let minutos = fecha.getMinutes();
                  return (
                    <div className="cita" key={cita._id}>
                      <div className="cita--header">
                        <h3>{cita.nombre}</h3>
                        <p className="descripcion">{`${dia}/${mes}/${year} ${hora}:${minutos}`}</p>
                      </div>
                      <div className="cita--body">
                        <p className="descripcion">{cita.descripcion}</p>
                        <p
                          className={
                            cita.estado === "Atendida"
                              ? "atendida"
                              : cita.estado === "Pendiente"
                              ? "pendiente"
                              : ""
                          }
                        >
                          {cita.estado}
                        </p>
                      </div>
                    </div>
                  );
                })
            : citasFiltradas === "3"
            ? citas.citas.map((cita) => {
                let fecha = new Date(cita.fecha);
                let dia = fecha.getDate();
                let mes = fecha.getMonth() + 1;
                let year = fecha.getFullYear();
                let hora = fecha.getHours();
                let minutos = fecha.getMinutes();
                return (
                  <div className="cita" key={cita._id}>
                    <div className="cita--header">
                      <h3>{cita.nombre}</h3>
                      <p>{`${dia}/${mes}/${year} ${hora}:${minutos}`}</p>
                    </div>
                    <div className="cita--body">
                      <p className="descripcion">{cita.descripcion}</p>
                      <p
                        className={
                          cita.estado === "Atendida"
                            ? "atendida"
                            : cita.estado === "Pendiente"
                            ? "pendiente"
                            : ""
                        }
                      >
                        {cita.estado}
                      </p>
                    </div>
                  </div>
                );
              })
            : null}
        </div>
        {/* <button onClick={() => setPopUpSolicitarCita(true)}>SOLICITAR CITA</button> */}
      </div>
      {popUpSolicitarCita ? (
        <div id="popUpSolicitarCita">
          <div className="popUpSolicitarCita--container">
            <div className="popUpSolicitarCita--header">
              <h3>Solicitar Cita</h3>
              <button onClick={() => setPopUpSolicitarCita(false)}>X</button>
            </div>
            <div className="popUpSolicitarCita--body">
              <div className="popUpSolicitarCita--body--form">
                <div className="input--container">
                  <label>Nombre</label>
                  <input type="text" value={nombre} />
                </div>
                <div className="input--container">
                  <label>Fecha</label>
                  <input
                    type="date"
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                  />
                </div>
                <div className="input--container">
                  <label>Motivo</label>
                  <textarea
                    value={motivo}
                    onChange={(e) => setMotivo(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="popUpSolicitarCita--footer">
              <button onClick={() => setPopUpSolicitarCita(false)}>Solicitar</button>
            </div>
          </div>
        </div>
      ) : null}
      <Toaster />
      {width < 550 ? <MobileAsesoradosMenu /> : null}
    </React.Fragment>
  );
}
