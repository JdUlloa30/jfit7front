/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import axios from "axios";
import { GeneralContext } from "../../context/Index";
import toast, { Toaster } from "react-hot-toast";
import Pregunta1Img from "../../assets/imgs/preguntas1.png";
import DesktopAdminMenu from "../../components/Menus/DesktopAdminMenu";
import "../../scss/Admin/citasAdmin.scss";

export default function CitasAdmin() {
  const { user } = React.useContext(GeneralContext);
  const [citas, setCitas] = React.useState([]);
  const [usuariosWeb, setUsuariosWeb] = React.useState([]);
  const [usuarioFiltrar, setUsuarioFiltrar] = React.useState("");
  const [filtroCitas, setFiltroCitas] = React.useState("Pendiente");
  const [modalAgregarCita, setModalAgregarCita] = React.useState(false);

  const cargarCitas = async () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "cita",
      headers: {
        Authorization: "Bearer " + user.token,
      },
    };
    toast.promise(
      axios.request(config).then((response) => {
        setCitas(response.data.citas);
      }),
      {
        loading: "Cargando citas",
        success: "Citas cargadas",
        error: (err) => `${err.response.data.msg}`,
      }
    );
  };
  const cargarUsuariosWeb = async () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "usuarios/",
      headers: {
        Authorization: "Bearer " + user.token,
      },
    };

    toast.promise(
      axios.request(config).then((response) => {
        setUsuariosWeb(response.data.users);
      }),
      {
        loading: "Cargando usuarios",
        success: "Usuarios cargados",
        error: (err) => `${err.response.data.msg}`,
      }
    );
  };
  const cambiarEstadoCita = async (id, estado) => {
    let data = JSON.stringify({
      estado: estado,
    });

    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "cita/" + id,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + user.token,
      },
      data: data,
    };

    axios.request(config).catch((error) => {
      toast.error(error.response.data.msg);
    });

    setCitas(
      citas.map((cita) => {
        if (cita._id === id) {
          cita.estado = estado;
        }
        return cita;
      })
    );
  };
  const crearNuevaCita = async (e) => {
    e.preventDefault();
    let data = JSON.stringify({
      id_usuario: e.target.id_usuario.value,
      nombre: e.target.nombre.value,
      descripcion: e.target.descripcion.value,
      fecha: e.target.fecha.value,
      estado: e.target.estado.value,
    });

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "cita",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + user.token,
      },
      data: data,
    };

    toast.promise(
      axios.request(config).then(() => {
        cargarCitas();
        e.target.reset();
      }),
      {
        loading: "Creando cita",
        success: "Cita creada",
        error: (err) => `${err.response.data.msg}`,
      }
    );
  };

  React.useEffect(() => {
    cargarUsuariosWeb();
    cargarCitas();
  }, []);

  return (
    <div id="admin--container">
      {modalAgregarCita && (
        <div id="modal-agregar-cita--container">
          <div className="modal">
            <div className="header">
              <h3>Agregar Cita</h3>
              <button onClick={() => setModalAgregarCita(false)}>
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
            <div className="body">
              <form onSubmit={crearNuevaCita}>
                <div className="input">
                  <div className="usuario-busqueda--container">
                    <label>Usuario</label>
                    <input
                      type="text"
                      placeholder="Buscar usuario"
                      onChange={(e) => setUsuarioFiltrar(e.target.value)}
                    />
                  </div>
                  <select name="id_usuario">
                    {usuariosWeb.filter(
                      (usuario) =>
                        usuario.nombre
                          .toLowerCase()
                          .includes(usuarioFiltrar.toLowerCase()) ||
                        usuario.email
                          .toLowerCase()
                          .includes(usuarioFiltrar.toLowerCase())
                    ).length === 0 ? (
                      <option>No hay usuarios</option>
                    ) : (
                      usuariosWeb
                        .filter(
                          (usuario) =>
                            usuario.nombre
                              .toLowerCase()
                              .includes(usuarioFiltrar.toLowerCase()) ||
                            usuario.email
                              .toLowerCase()
                              .includes(usuarioFiltrar.toLowerCase())
                        )
                        .map((usuario) => (
                          <option key={usuario._id} value={usuario._id}>
                            {usuario.nombre} - {usuario.email}
                          </option>
                        ))
                    )}
                  </select>
                </div>
                <div className="input">
                  <label>Fecha</label>
                  <input type="datetime-local" name="fecha" />
                </div>
                <div className="input">
                  <label>Titulo</label>
                  <input type="text" name="nombre" />
                </div>
                <div className="input">
                  <label>Descripcion</label>
                  <textarea name="descripcion"></textarea>
                </div>
                <div className="input">
                  <label>Estado</label>
                  <select name="estado">
                    <option value="Pendiente">Pendiente</option>
                    <option value="Atendida">Atendida</option>
                    <option value="Cancelada">Cancelada</option>
                  </select>
                </div>
                <button type="submit">Agregar Cita</button>
              </form>
            </div>
          </div>
        </div>
      )}
      <Toaster />
      <DesktopAdminMenu />
      <div id="admin-citas--container">
        <div className="left">
          <div className="up">
            <h3>Gestor Citas</h3>
            <p>
              En esta seccion podras ver tus futuras citas, agregar citas, cancelar
              citas o ver como tienes ocupado tu mes.
            </p>
            <button
              onClick={() => {
                setModalAgregarCita(true);
              }}
            >
              Agregar Cita
            </button>
          </div>
          <div className="down">
            <div className="header">
              <h3>Proximas Citas</h3>
              <select
                value={filtroCitas}
                onChange={(e) => setFiltroCitas(e.target.value)}
              >
                <option value="">Todas</option>
                <option value="Pendiente">Pendiente</option>
                <option value="Cancelada">Cancelada</option>
                <option value="Atendida">Atendida</option>
              </select>
            </div>
            <div className="citas-section--container">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Persona</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {citas.length > 0 ? (
                    citas
                      .filter((cita) => {
                        if (filtroCitas === "") {
                          return true;
                        } else {
                          return cita.estado === filtroCitas;
                        }
                      })
                      .map((cita) => (
                        <tr key={cita._id}>
                          <td>{new Date(cita.fecha).toLocaleDateString()}</td>
                          <td>
                            {new Date(cita.fecha).toLocaleTimeString("es-ES", {
                              timeZone: "UTC",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </td>
                          <td>
                            {usuariosWeb.find(
                              (usuario) => usuario._id === cita.id_usuario
                            )
                              ? usuariosWeb.find(
                                  (usuario) => usuario._id === cita.id_usuario
                                ).nombre
                              : null}
                          </td>
                          <td
                            className={
                              cita.estado === "Atendida"
                                ? "cita-atendida"
                                : cita.estado === "Pendiente"
                                ? "cita-pendiente"
                                : "cita-cancelada"
                            }
                          >
                            {cita.estado}
                          </td>
                          <td>
                            <button
                              onClick={() => {
                                cambiarEstadoCita(cita._id, "Atendida");
                              }}
                            >
                              <i className="bi bi-check-circle"></i>
                            </button>
                            <button
                              onClick={() => {
                                cambiarEstadoCita(cita._id, "Pendiente");
                              }}
                            >
                              <i className="bi bi-hourglass-top"></i>
                            </button>
                            <button
                              onClick={() => {
                                cambiarEstadoCita(cita._id, "Cancelada");
                              }}
                            >
                              <i className="bi bi-x-circle"></i>
                            </button>
                          </td>
                        </tr>
                      ))
                  ) : (
                    <tr>
                      <td colSpan="5">No hay citas</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="rigth">
          <div className="up">
            <h3>
              Cantidad Citas día{" "}
              {new Date().toLocaleDateString("es-ES", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </h3>
            <p>
              En esta seccion podras ver cuantas citas tienes el dia de hoy y cuantas
              citas tienes pendientes.
            </p>
            <div className="citas-dia-section--container">
              <div className="cita">
                <h4>Atendidas</h4>
                <p>
                  {
                    citas.filter(
                      (cita) =>
                        cita.estado === "Atendida" &&
                        new Date(cita.fecha).toLocaleDateString() ===
                          new Date().toLocaleDateString()
                    ).length
                  }
                </p>
              </div>
              <div className="cita">
                <h4>Pendientes</h4>
                <p>
                  {
                    citas.filter(
                      (cita) =>
                        cita.estado === "Pendiente" &&
                        new Date(cita.fecha).toLocaleDateString() ===
                          new Date().toLocaleDateString()
                    ).length
                  }
                </p>
              </div>
              <div className="cita">
                <h4>Canceladas</h4>
                <p>
                  {
                    citas.filter(
                      (cita) =>
                        cita.estado === "Cancelada" &&
                        new Date(cita.fecha).toLocaleDateString() ===
                          new Date().toLocaleDateString()
                    ).length
                  }
                </p>
              </div>
            </div>
          </div>
          <div className="down">
            <img src={Pregunta1Img} alt="imagen zen" />
          </div>
        </div>
      </div>
    </div>
  );
}
