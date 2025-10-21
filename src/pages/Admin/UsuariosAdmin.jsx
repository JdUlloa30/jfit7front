/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import DesktopAdminMenu from "../../components/Menus/DesktopAdminMenu";
import "../../scss/Admin/usuariosAdmin.scss";
import { GeneralContext } from "../../context/Index";
import { format } from "date-fns";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import VisualizarRutinas from "../../components/Admin/VisualizarRutinas";
import VisualizarDietas from "../../components/Admin/VisualizadorDietas";
import LocalDiningIcon from "@mui/icons-material/LocalDining";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import MonitorWeightIcon from "@mui/icons-material/MonitorWeight";
import RemoveModeratorIcon from "@mui/icons-material/RemoveModerator";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import Pregunta1Img from "../../assets/imgs/preguntas1.png";

function AddMembresia({ closeModal, usuarioActual, user, cargarUsuarios }) {
  const [tipoMembresia, setTipoMembresia] = React.useState("");

  const handleAgregarMembresia = (e) => {
    e.preventDefault();
    let data = JSON.stringify({
      id_usuario: usuarioActual._id,
      nombre: e.target.nombre.value,
      precio: e.target.precio.value,
      duracion: e.target.duracion.value,
      fecha_inicio: new Date(),
      tipo: tipoMembresia,
    });

    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "membresia/" + usuarioActual._id,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      data: data,
    };

    toast.promise(
      axios.request(config).then((data) => {
        e.target.reset();
        closeModal();
        cargarUsuarios();
      }),
      {
        loading: "Agregando Membresia...",
        success: "Membresia Agregada con exito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };
  return (
    <div className="modal-membresia--container">
      <div className="modal-add-membresia-content--container">
        <h4>Agregar Membresia</h4>
        <form onSubmit={handleAgregarMembresia}>
          <div className="input--container">
            <label htmlFor="nombre">Nombre de la Membresia</label>
            <input type="text" id="nombre" name="nombre" />
          </div>
          <div className="input-group--container">
            <div className="input--container">
              <label htmlFor="precio">Precio</label>
              <input type="number" id="precio" name="precio" />
            </div>
            <div className="input--container">
              <label htmlFor="duracion">Duración</label>
              <input
                type="number"
                id="duracion"
                name="duracion"
                placeholder="Meses"
              />
            </div>
          </div>
          <div className="input--container">
            <label htmlFor="tipo">Tipo de Membresia</label>
            <select
              id="tipo"
              name="tipo"
              value={tipoMembresia}
              onChange={(e) => setTipoMembresia(e.target.value)}
              className="select-tipo-membresia"
            >
              <option value="" disabled>
                Seleccionar Tipo
              </option>
              <option value="basica">Básica</option>
              <option value="media">Media</option>
              <option value="premium">Premium</option>
            </select>
          </div>
          <button type="submit">Agregar Membresia</button>
        </form>
        <button onClick={closeModal}>Cerrar</button>
      </div>
    </div>
  );
}
function VerMembresia({ closeModal, usuarioActual }) {
  const tipos = {
    sin_membresia: "Sin Membresia",
    basica: "Básica",
    media: "Media",
    premium: "Premium",
  };
  return (
    <div className="modal-membresia--container">
      <div className="modal-ver-membresia-content--container">
        <h4>Membresia de {usuarioActual.nombre}</h4>
        <div className="input--container">
          <label htmlFor="nombre">Nombre de la Membresia</label>
          <text id="nombre">{usuarioActual.membresia.nombre}</text>
        </div>
        <div className="input--container">
          <label htmlFor="fecha">Fecha de Inicio</label>
          <text id="fecha">
            {format(
              new Date(usuarioActual.membresia.fecha_inicio),
              "dd/MM/yyyy HH:mm:ss"
            )}
          </text>
        </div>
        <div className="input-group--container">
          <div className="input--container">
            <label htmlFor="precio">Precio ($)</label>
            <text id="precio">{usuarioActual.membresia.precio}</text>
          </div>
          <div className="input--container">
            <label htmlFor="duracion">Duración (Meses)</label>
            <text id="duracion">{usuarioActual.membresia.duracion}</text>
          </div>
        </div>
        <div className="input--container">
          <label htmlFor="tipo">Tipo de Membresia</label>
          <text id="tipo">{tipos[usuarioActual.membresia.tipo]}</text>
        </div>
        <label>Historial de Renovaciones</label>
        <div className="renovaciones--container">
          
          {usuarioActual.membresia.fechas_renovaciones.map(
            (renovacion, idx) => (
              <div className="renovacion--container" key={idx}>
                <h5>
                  {format(new Date(renovacion.fecha), "dd/MM/yyyy HH:mm:ss")}
                </h5>
                {/* <p>{alimento.descripcion}</p> */}
                <div className="detalle--container">
                  <p>
                    <span>Tipo:</span> {tipos[renovacion.tipo]}
                  </p>
                  <p>
                    <span>Precio ($):</span> {renovacion.precio}
                  </p>
                  <p>
                    <span>Duracion (Meses):</span> {renovacion.duracion}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
        {/* <button type="submit">Agregar Membresia</button> */}
        <button onClick={closeModal}>Cerrar</button>
      </div>
    </div>
  );
}
function RemoverMembresia({ closeModal, usuarioActual, user, cargarUsuarios }) {
  const cancelarMembresia = () => {
    let data = {
      nombre: "",
      precio: 0,
      fecha_inicio: new Date(),
      duracion: 0,
      tipo: "sin_membresia",
      fechas_renovaciones: [
        ...usuarioActual.membresia.fechas_renovaciones,
        {
          fecha: usuarioActual.membresia.fecha_inicio,
          precio: usuarioActual.membresia.precio,
          duracion: usuarioActual.membresia.duracion,
          tipo: usuarioActual.membresia.tipo,
        },
      ],
    };
    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "membresia/" + usuarioActual._id,
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
      data: data,
    };

    toast.promise(
      axios.request(config).then((data) => {
        closeModal();
        cargarUsuarios();
      }),
      {
        loading: "Cancelando Membresia...",
        success: "Membresia Cancelada con exito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };
  return (
    <div className="modal-membresia--container">
      <div className="modal-eliminar-membresia-content--container">
        <h4>Remover la Membresia de {usuarioActual.nombre}</h4>
        <p>¿Está seguro de remover esta membresia?</p>
        <div className="btns">
          <button onClick={cancelarMembresia}>Sí</button>
          <button onClick={closeModal}>No</button>
        </div>
      </div>
    </div>
  );
}

export default function UsuariosAdmin() {
  const {user } = React.useContext(GeneralContext);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalType, setModalType] = React.useState("");
  const [usuariosCargados, setUsuariosCargados] = React.useState([]);
  const [usuarioBuscado, setUsuarioBuscado] = React.useState("");
  const [usuariosFiltrados, setUsuariosFiltrados] = React.useState([]);
  const [usuarioActual, setUsuarioActual] = React.useState({}); // Usuario seleccionado para crear, editar o eliminar dieta
  const [pesoCorporalActual, setPesoCorporalActual] = React.useState(0); // Peso corporal actual del usuario

  //Lista de usuarios de prueba

  const cargarUsuarios = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "usuarios/",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };

    toast.promise(
      axios.request(config).then((response) => {
        cargarMembresias(response.data.users);
      }),
      {
        loading: "Cargando Usuarios...",
        success: "Usuarios Cargados con exito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };

  const cargarMembresias = (usuarios) => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "membresia/",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };

    toast.promise(
      axios.request(config).then((response) => {
        const usuariosConMembresias = usuarios.map((usuario) => ({
          ...usuario,
          membresia:
            response.data.membresias.find(
              (membresia) => membresia.id_usuario === usuario._id
            ) || {},
        }));
        setUsuariosCargados(usuariosConMembresias);
      }),
      {
        loading: "Cargando Membresias...",
        success: "Membresias Cargadas con exito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };

  const cargarPesoCorporal = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "progreso/" + usuarioActual._id,
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };
    const idT = toast.loading("Cargando Peso Corporal...");
    axios
      .request(config)
      .then((response) => {
        const p = response.data.peso.peso_corporal;
        if (p.length > 0) {
          toast.success("Peso Corporal Cargado con exito", { id: idT });
          setPesoCorporalActual(p[p.length - 1].peso);
        } else {
          setPesoCorporalActual(0);
        }
      })
      .catch((err) => {
        toast.error(`No se ha encontrado un Peso Corporal`, { id: idT });
      });
  };

  //Gestionar la apertura del modal para visualizar las dietas o rutinas
  const openModal = (type) => {
    setModalType(type); // Establecer el tipo de modal
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType(""); // Restablecer el tipo de modal al cerrar
    setPesoCorporalActual(0);
  };

  const handleActualizarPeso = (e) => {
    e.preventDefault();
    let data = JSON.stringify({
      id_usuario: usuarioActual._id,
      pesoCor: {
        peso: e.target.peso.value,
      },
    });

    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "progreso/peso-corporal",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      data: data,
    };

    toast.promise(
      axios.request(config).then((data) => {
        e.target.reset();
        closeModal();
      }),
      {
        loading: "Actualizando...",
        success: "Actualización de peso exitosa",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };

  const renderModalContent = () => {
    // Renderizar contenido del modal según el tipo
    switch (modalType) {
      case "mostrar-rutina":
        return (
          <div className="modal-rutinas--container">
            <div className="modal-rutinas-content--container">
              <h4>Rutina de {usuarioActual.nombre}</h4>
              <VisualizarRutinas usuario={usuarioActual} />
              <button onClick={closeModal}>Cerrar</button>
            </div>
          </div>
        );
      case "mostrar-dieta":
        return (
          <div className="modal-dietas--container">
            <div className="modal-dietas-content--container">
              <h4>Dieta de {usuarioActual.nombre}</h4>
              <VisualizarDietas usuario={usuarioActual} />
              <button onClick={closeModal}>Cerrar</button>
            </div>
          </div>
        );
      case "modificar-peso":
        cargarPesoCorporal();
        return (
          <div className="modal-modificar_peso--container ">
            <div className="modal-modificar_peso-content--container">
              <h4>Modificar Peso Corporal de {usuarioActual.nombre}</h4>

              <div className="input--container">
                <text>Último Peso Registrado: {pesoCorporalActual} kg</text>
              </div>
              <form onSubmit={handleActualizarPeso}>
                <div className="input--container">
                  <label htmlFor="peso">Nuevo Peso Medido</label>
                  <input type="text" id="peso" name="peso_corporal"></input>
                </div>
                <button type="submit">Actualizar</button>
              </form>
              <button onClick={closeModal}>Cerrar</button>
            </div>
          </div>
        );
      case "agregar-membresia":
        return (
          <AddMembresia
            closeModal={closeModal}
            usuarioActual={usuarioActual}
            user={user}
            cargarUsuarios={cargarUsuarios}
          />
        );
      case "ver-membresia":
        return (
          <VerMembresia closeModal={closeModal} usuarioActual={usuarioActual} />
        );
      case "remover-membresia":
        return (
          <RemoverMembresia
            closeModal={closeModal}
            usuarioActual={usuarioActual}
            user={user}
            cargarUsuarios={cargarUsuarios}
          />
        );
      default:
        return null;
    }
  };

  const filtrarUsuariosUsuarioBuscado = () => {
    setUsuariosFiltrados(
      usuariosCargados.filter((usuario) =>
        usuario.nombre.toLowerCase().includes(usuarioBuscado.toLowerCase())
      )
    );
  };

  React.useEffect(() => {
    filtrarUsuariosUsuarioBuscado();
  }, [usuarioBuscado, usuariosCargados]);

  React.useEffect(() => {
    cargarUsuarios();
    //cargarMembresias();
  }, []);

  return (
    <div id="admin--container">
      <DesktopAdminMenu />
      <div id="admin-usuarios--container">
        <div className="left">
          <div className="up">
            <h3>Gestión de Usuarios</h3>
            <p>
              En esta sección podrás gestionar todos los usuarios. Podrás
              revisar sus dietas y rutinas asignadas, modificar el peso actual y
              gestionar las membresias de los usuarios.
            </p>
          </div>
          <div className="down">
            <div className="header--container">
              <h3>Usuarios</h3>
              <input
                type="text"
                placeholder="Buscar un usuario"
                value={usuarioBuscado}
                onChange={(e) => {
                  setUsuarioBuscado(e.target.value);
                }}
              />
            </div>
            <div className="usuarios--container">
              <table>
                <thead>
                  <tr>
                    <th key={"nombre"}>Nombre</th>
                    <th key={"control"}>Control</th>
                    <th key={"membresias"}>Membresías</th>
                  </tr>
                </thead>
                <tbody>
                  {usuariosFiltrados.length > 0 ? (
                    usuariosFiltrados.map((usuario) => (
                      <tr key={usuario.id}>
                        <td>{usuario.nombre}</td>
                        <td className="btns">
                          <button
                            title="Consultar Dieta"
                            onClick={() => {
                              setUsuarioActual(usuario);
                              openModal("mostrar-dieta");
                            }}
                          >
                            <LocalDiningIcon />
                          </button>
                          <button
                            title="Consultar Rutina"
                            onClick={() => {
                              setUsuarioActual(usuario);
                              openModal("mostrar-rutina");
                            }}
                          >
                            <FitnessCenterIcon />
                          </button>
                          <button
                            title="Modificar Peso"
                            onClick={() => {
                              setUsuarioActual(usuario);
                              openModal("modificar-peso");
                            }}
                          >
                            <MonitorWeightIcon />
                          </button>
                        </td>
                        <td className="btns">
                          <button
                            title="Ver Membresía"
                            className={
                              Object.keys(usuario.membresia).length === 0 ||
                              usuario.membresia.tipo === "sin_membresia"
                                ? "noMiembro"
                                : ""
                            }
                            onClick={() => {
                              setUsuarioActual(usuario);
                              openModal("ver-membresia");
                            }}
                          >
                            <VerifiedUserIcon></VerifiedUserIcon>
                          </button>
                          <button
                            title="Agregar Membresía"
                            className={
                              Object.keys(usuario.membresia).length === 0 ||
                              usuario.membresia.tipo === "sin_membresia"
                                ? ""
                                : "noMiembro"
                            }
                            onClick={() => {
                              setUsuarioActual(usuario);
                              openModal("agregar-membresia");
                            }}
                          >
                            <HealthAndSafetyIcon />
                          </button>
                          <button
                            title="Remover Membresía"
                            className={
                              Object.keys(usuario.membresia).length === 0 ||
                              usuario.membresia.tipo === "sin_membresia"
                                ? "noMiembro"
                                : ""
                            }
                            onClick={() => {
                              setUsuarioActual(usuario);
                              openModal("remover-membresia");
                            }}
                          >
                            <RemoveModeratorIcon></RemoveModeratorIcon>
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="anular-estilos" colSpan="3">
                        No hay usuarios
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="rigth">
          <div className="up">
            <h5>
              USUARIOS PARA GESTIONAR MEMBRESIAS O BLOQUEARLOS, FUNCION DE
              BLOQUEO AUN NO EN EL BACKEND DEJAR ESTO PARA EL FINAL HASTA
              AGREGARLO
            </h5>
          </div>
          <div className="down">
            <img alt="imagen zen" src={Pregunta1Img}/>
          </div>
        </div>
        {modalOpen && (
          <div className="modal">
            <div className="modal-content">
              {/* Renderizar contenido del modal */}
              {renderModalContent()}
            </div>
          </div>
        )}
      </div>
      <Toaster></Toaster>
    </div>
  );
}
