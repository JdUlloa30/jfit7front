/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { GeneralContext } from "../../context/Index";
import Chart from "chart.js/auto";
import { Line, Bar } from "react-chartjs-2";
import DesktopAdminMenu from "../../components/Menus/DesktopAdminMenu";
import CreadorDietas from "../../components/Admin/CreadorDietas";
import EditarDietas from "../../components/Admin/EditarDietas";
import Logo from "../../assets/imgs/preguntas5.jpeg";
import "../../scss/Admin/dietasAdmin.scss";

export default function DietasAdmin() {
  const { loadUser, user } = React.useContext(GeneralContext);
  const [tipoGrafica, setTipoGrafica] = React.useState("line"); // Puedes cambiar el tipo de gráfica aquí
  const [selectedYear, setSelectedYear] = React.useState("");
  const [selectedMonth, setSelectedMonth] = React.useState("");
  const [selectedDay, setSelectedDay] = React.useState("");
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalType, setModalType] = React.useState("");
  const [alimentoBuscado, setAlimentoBuscado] = React.useState("");
  const [usuarioBuscado, setUsuarioBuscado] = React.useState("");
  const [usuariosFiltrados, setUsuariosFiltrados] = React.useState([]); // Usuarios filtrados por busqueda [nombre, apellidos
  const [usuariosCargados, setUsuariosCargados] = React.useState([]);
  const [usuarioActual, setUsuarioActual] = React.useState({}); // Usuario seleccionado para crear, editar o eliminar dieta
  const [usuarioGenereteChartData, setUsuarioGenereteChartData] = React.useState([]); // Usuario seleccionado para generar grafica
  const [alimentoCargado, setAlimentoCargado] = React.useState({
    alimentos: [],
  });
  const alimentosFiltrados = alimentoCargado.alimentos.filter((alimento) =>
    alimento.nombre.toLowerCase().includes(alimentoBuscado.toLowerCase())
  );
  const filtrarUsuariosUsuarioBuscado = () => {
    setUsuariosFiltrados(
      usuariosCargados.filter(
        (usuario) =>
          usuario.nombre.toLowerCase().includes(usuarioBuscado.toLowerCase()) ||
          usuario.apellidos.toLowerCase().includes(usuarioBuscado.toLowerCase())
      )
    );
  };

  //Funciones Manejo API
  const handleCrearAlimento = (e) => {
    e.preventDefault();
    let data = JSON.stringify({
      nombre: e.target.nombre.value,
      descripcion: e.target.descripcion.value,
      calorias: e.target.calorias.value,
      proteinas: e.target.proteinas.value,
      grasas: e.target.grasas.value,
      carbohidratos: e.target.carbohidratos.value,
      cantidad: e.target.cantidad.value,
    });

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "alimento/",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      data: data,
    };

    toast.promise(
      axios.request(config).then((data) => {
        e.target.reset();
      }),
      {
        loading: "Guardando...",
        success: "Guardado con exito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };
  const cargarAlimentos = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "alimento",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };

    toast.promise(
      axios.request(config).then((response) => {
        setAlimentoCargado({
          alimentos: response.data.alimentos,
        });
      }),
      {
        loading: "Cargando Alimentos...",
        success: "Alimentos Cargados con exito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };
  const eliminarAlimento = (id) => {
    let config = {
      method: "delete",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "alimento/" + id,
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };

    toast.error("Alimento eliminado");
    // toast.promise(axios.request(config), {
    //   loading: "Eliminando...",
    //   success: "Eliminado con exito",
    //   error: (err) => {
    //     return `${err.response.data.msg}`;
    //   },
    // });
  };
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
        setUsuariosCargados(response.data.users);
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
  const cargarUsuarioGrafica = (user_id_chart) => {
    let datosUsuario = "";
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "progreso/" + user_id_chart,
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };

    toast.promise(
      axios.request(config).then((response) => {
        setUsuarioGenereteChartData(response.data.peso.peso_corporal);
      }),
      {
        loading: "Cargando Progreso...",
        success: "Progreso Usuario Cargado con exito",
        error: (err) => {
          setUsuarioGenereteChartData([]);
          return `${err.response.data.msg}`;
        },
      }
    );
  };

  // Funciones Manejo Modal
  const openModal = (type) => {
    setModalType(type); // Establecer el tipo de modal
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalType(""); // Restablecer el tipo de modal al cerrar
  };
  const renderModalContent = () => {
    // Renderizar contenido del modal según el tipo
    switch (modalType) {
      case "agregar-alimento":
        return (
          <div className="modal-dietas--container">
            <div className="modal-alimentos-content--container">
              <h4>Agregar Alimento</h4>
              <form onSubmit={handleCrearAlimento}>
                <div className="input--container">
                  <label htmlFor="nombre">Nombre</label>
                  <input type="text" id="nombre" name="nombre" />
                </div>
                <div className="input--container">
                  <label htmlFor="descripcion">Descripción</label>
                  <textarea id="descripcion" name="descripcion"></textarea>
                </div>
                <div className="input-group--container">
                  <div className="input--container">
                    <label htmlFor="calorias">Calorias</label>
                    <input type="number" id="calorias" name="calorias" />
                  </div>
                  <div className="input--container">
                    <label htmlFor="proteinas">Proteinas</label>
                    <input type="number" id="proteinas" name="proteinas" />
                  </div>
                </div>
                <div className="input-group--container">
                  <div className="input--container">
                    <label htmlFor="grasas">Grasas</label>
                    <input type="number" id="grasas" name="grasas" />
                  </div>
                  <div className="input--container">
                    <label htmlFor="carbohidratos">Carbohidratos</label>
                    <input type="number" id="carbohidratos" name="carbohidratos" />
                  </div>
                </div>
                <div className="input--container">
                  <label htmlFor="cantidad">Cantidad</label>
                  <input type="number" id="cantidad" name="cantidad" />
                </div>
                <button type="submit">Crear Alimento</button>
              </form>
              <button onClick={closeModal}>Cerrar</button>
            </div>
          </div>
        );
      case "editar-alimento":
        return (
          <div className="modal-dietas--container">
            <div className="modal-alimentos-content--container">
              <h4>Editar Alimento</h4>
              <p>Lista alimentos</p>
              <input
                type="text"
                placeholder="Buscar alimento"
                value={alimentoBuscado}
                onChange={(e) => {
                  setAlimentoBuscado(e.target.value);
                }}
              />
              <div className="alimentos--container">
                {alimentosFiltrados &&
                  alimentosFiltrados.map((alimento) => (
                    <div className="alimento--container" key={alimento._id}>
                      <h5>{alimento.nombre}</h5>
                      <p>{alimento.descripcion}</p>
                      <div className="calorias--container">
                        <p>
                          <span>CAL:</span> {alimento.calorias}
                        </p>
                        <p>
                          <span>P:</span> {alimento.proteinas}
                        </p>
                        <p>
                          <span>G:</span> {alimento.grasas}
                        </p>
                        <p>
                          <span>CH:</span> {alimento.carbohidratos}
                        </p>
                        <p>
                          <span>CANT:</span> {alimento.cantidad}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
              <button onClick={closeModal}>Cerrar</button>
            </div>
          </div>
        );
      case "eliminar-alimento":
        return (
          <div className="modal-dietas--container">
            <div className="modal-alimentos-content--container">
              <h4>Eliminar Alimento</h4>
              <p>Lista alimentos</p>
              <input
                type="text"
                placeholder="Buscar alimento"
                value={alimentoBuscado}
                onChange={(e) => {
                  setAlimentoBuscado(e.target.value);
                }}
              />
              <div className="alimentos--container">
                {alimentosFiltrados &&
                  alimentosFiltrados.map((alimento) => (
                    <div
                      className="alimento--container"
                      key={alimento._id}
                      onClick={() => eliminarAlimento(alimento._id)}
                    >
                      <h5>{alimento.nombre}</h5>
                      <p>{alimento.descripcion}</p>
                      <div className="calorias--container">
                        <p>
                          <span>CAL:</span> {alimento.calorias}
                        </p>
                        <p>
                          <span>P:</span> {alimento.proteinas}
                        </p>
                        <p>
                          <span>G:</span> {alimento.grasas}
                        </p>
                        <p>
                          <span>CH:</span> {alimento.carbohidratos}
                        </p>
                        <p>
                          <span>CANT:</span> {alimento.cantidad}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
              <button onClick={closeModal}>Cerrar</button>
            </div>
          </div>
        );
      case "agregar-dieta":
        return (
          <div className="modal-dietas--container">
            <div className="modal-dietas-content--container">
              <h4>Agregar Dieta a {usuarioActual.nombre}</h4>
              <CreadorDietas
                usuario={usuarioActual}
                alimentos={alimentoCargado}
                cargarAlimentos={cargarAlimentos}
              />
              <button onClick={closeModal}>Cerrar</button>
            </div>
          </div>
        );
      case "editar-dieta":
        return (
          <div className="modal-dietas--container">
            <div className="modal-dietas-content--container">
              <h4>Editar Dieta de {usuarioActual.nombre}</h4>
              <EditarDietas
                usuario={usuarioActual}
                alimentos={alimentoCargado}
                setModalOpen={setModalOpen}
              />
              <button onClick={closeModal}>Cerrar</button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Funciones Manejo Grafica Cantidad de Dietas
  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
    setSelectedMonth(""); // Reinicia el mes cuando se selecciona un año
    setSelectedDay(""); // Reinicia el día cuando se selecciona un año
  };
  const handleMonthChange = (event) => {
    setSelectedMonth(event.target.value);
    setSelectedDay(""); // Reinicia el día cuando se selecciona un mes
  };
  const handleDayChange = (event) => {
    setSelectedDay(event.target.value);
  };
  const filterData = () => {
    let filteredData = usuariosCargados;

    if (selectedYear !== "") {
      filteredData = filteredData.filter((usuario) => {
        console.log(new Date(usuario.fecha_dieta).getFullYear().toString());
        console.log(selectedYear);
        console.log(
          new Date(usuario.fecha_dieta).getFullYear().toString() === selectedYear
        );
        return (
          new Date(usuario.fecha_dieta).getFullYear().toString() === selectedYear
        );
      });
    }

    if (selectedMonth !== "") {
      filteredData = filteredData.filter((usuario) => {
        console.log(new Date(usuario.fecha_dieta).getMonth() + 1);
        console.log(parseInt(selectedMonth));
        console.log(
          new Date(usuario.fecha_dieta).getMonth() + 1 === parseInt(selectedMonth)
        );
        return (
          new Date(usuario.fecha_dieta).getMonth() + 1 === parseInt(selectedMonth)
        );
      });
    }

    if (selectedDay !== "") {
      filteredData = filteredData.filter(
        (usuario) =>
          new Date(usuario.fecha_dieta).getDate() === parseInt(selectedDay)
      );
    }

    return filteredData;
  };
  const generateChartData = () => {
    return {
      labels:
        usuarioGenereteChartData.length > 0
          ? usuarioGenereteChartData.map((item) =>
              new Date(item.fecha).toLocaleDateString()
            )
          : [],
      datasets: [
        {
          label: "Peso",
          data:
            usuarioGenereteChartData.length > 0
              ? usuarioGenereteChartData.map((item) => item.peso)
              : [],
          backgroundColor: "rgba(75,192,192,0.2)",
          borderColor: "rgba(75,192,192,1)",
          borderWidth: 1,
        },
      ],
    };
  };

  React.useEffect(() => {
    filtrarUsuariosUsuarioBuscado();
  }, [usuarioBuscado, usuariosCargados]);
  React.useEffect(() => {
    // loadUser();
    // cargarAlimentos();
    cargarUsuarios();
  }, []);
  return (
    <div id="admin--container">
      <DesktopAdminMenu />
      <div id="admin-dieta--container">
        <div className="left">
          <div className="up">
            <h3>Gestor de Dietas</h3>
            <p>
              En esta sección podrás gestionar las dietas de los usuarios. Podrás
              crear, editar y eliminar dietas.
            </p>
            <div className="opciones-rapidas--container">
              <button onClick={() => openModal("agregar-alimento")}>
                Agregar Alimento <i className="bi bi-plus-circle"></i>
              </button>
              <button
                onClick={() => {
                  openModal("editar-alimento");
                  cargarAlimentos();
                }}
              >
                Editar Alimento <i className="bi bi-pencil-fill"></i>
              </button>
              <button
                onClick={() => {
                  openModal("eliminar-alimento");
                  cargarAlimentos();
                }}
              >
                Eliminar Alimento <i className="bi bi-x-circle"></i>
              </button>
            </div>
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
                    <th>Nombre</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {usuariosFiltrados.length > 0 ? (
                    usuariosFiltrados.map((usuario) => (
                      <tr key={usuario._id}>
                        <td onClick={() => cargarUsuarioGrafica(usuario._id)}>
                          {usuario.nombre}
                        </td>
                        <td>
                          <button
                            onClick={() => {
                              setUsuarioActual(usuario);
                              openModal("agregar-dieta");
                            }}
                          >
                            <i className="bi bi-plus-circle"></i>
                          </button>
                          <button
                            onClick={() => {
                              setUsuarioActual(usuario);
                              openModal("editar-dieta");
                            }}
                          >
                            <i className="bi bi-pencil-square"></i>
                          </button>
                          <button>
                            <i className="bi bi-trash"></i>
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
        <div className="right">
          <div className="up">
            <div className="head--container">
              <h3>Grafica Evolucion Usuario</h3>
              <select
                value={tipoGrafica}
                onChange={(e) => setTipoGrafica(e.target.value)}
              >
                <option value="line">Lineas</option>
                <option value="bar">Barras</option>
              </select>
            </div>
            <div className="filter-dropdowns--container">
              <select value={selectedYear} onChange={handleYearChange}>
                <option value="">Año</option>
                {/* Añade opciones de años según tus datos reales */}
                <option value="2021">2021</option>
                <option value="2022">2022</option>
                {/* ... otras opciones de años */}
              </select>

              {selectedYear && (
                <select value={selectedMonth} onChange={handleMonthChange}>
                  <option value="">Mes</option>
                  <option value="1">Enero</option>
                  <option value="2">Febrero</option>
                  <option value="3">Marzo</option>
                  <option value="4">Abril</option>
                  <option value="5">Mayo</option>
                  <option value="6">Junio</option>
                  <option value="7">Julio</option>
                  <option value="8">Agosto</option>
                  <option value="9">Septiembre</option>
                  <option value="10">Octubre</option>
                  <option value="11">Noviembre</option>
                  <option value="12">Diciembre</option>
                </select>
              )}

              {selectedMonth && (
                <select value={selectedDay} onChange={handleDayChange}>
                  <option value="">Día</option>
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <div className="graficas--container">
              {tipoGrafica === "line" ? (
                <Line data={generateChartData()} />
              ) : (
                // <></>
                <Bar data={generateChartData()} />
                // <></>
              )}
            </div>
          </div>
          <div className="down">
            <img src={Logo} alt="palabra jfit7 en mod0o grafiti" />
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
      <Toaster />
    </div>
  );
}
