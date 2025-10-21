/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import DesktopAdminMenu from "../../components/Menus/DesktopAdminMenu";
import "../../scss/Admin/rutinasAdmin.scss";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { GeneralContext } from "../../context/Index";
import { Line, Bar } from "react-chartjs-2";
import CreadorRutinas from "../../components/Admin/CreadorRutinas";
import EditarRutinas from "../../components/Admin/EditarRutinas";
import Logo from "../../assets/imgs/preguntas5.jpeg";

function AgregarEjercicio({ user, closeModal, cargarEjercicios }) {
  const [tipo_ejercicio, setTipoEjercicio] = React.useState("");
  const handleCrearEjercicio = (e) => {
    e.preventDefault();
    let data = JSON.stringify({
      nombre: e.target.nombre.value,
      descripcion: e.target.descripcion.value,
      leyenda: e.target.leyenda.value,
      tipo: e.target.tipo.value,
    });

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "ejercicio/",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      data: data,
    };

    toast.promise(
      axios.request(config).then((data) => {
        e.target.reset();
        cargarEjercicios(); // Recargar ejercicios después de guardar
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

  return (
    <div className="modal-rutinas--container">
      <div className="modal-ejercicios-content--container">
        <h4>Agregar Ejercicio</h4>
        <form onSubmit={handleCrearEjercicio}>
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
              <label htmlFor="leyenda">Grupo Muscular</label>
              <input type="text" id="leyenda" name="leyenda" />
            </div>
            <div className="input--container">
              <label htmlFor="tipo">Tipo</label>
              <select
                id="tipo"
                name="tipo"
                value={tipo_ejercicio}
                onChange={(e) => setTipoEjercicio(e.target.value)}
                className="select-tipo-ejercicio"
              >
                <option value="" disabled>
                  Seleccionar Tipo
                </option>
                <option value="cardio">Cardio</option>
                <option value="pesas">Pesas</option>
              </select>
            </div>
          </div>
          <button type="submit">Crear Ejercicio</button>
        </form>
        <button onClick={closeModal}>Cerrar</button>
      </div>
    </div>
  );
}

function SelectorEjercicio({ closeModal, ejercicioCargado, openModal, setEjercicioSeleccionado,ejercicioSeleccionado }) {
  const [ejercicioBuscado, setEjercicioBuscado] = React.useState("");
  const [ejerciciosFiltrados, setEjerciciosFiltrados] = React.useState([]);

  const filtrarEjercicios= () => {
    setEjerciciosFiltrados(
      ejercicioCargado.ejercicios.filter((ejercicio) =>
      ejercicio.nombre.toLowerCase().includes(ejercicioBuscado.toLowerCase())
      )
    );
  };

  React.useEffect(() => {
    filtrarEjercicios();
  }, [ejercicioBuscado, ejercicioCargado]);

  const handleModificarEjercicio=(ejercicio)=>{
    setEjercicioSeleccionado([...ejercicioSeleccionado,ejercicio])
    closeModal()
    openModal("modificar-ejercicio")
  }
  return (
    <div className="modal-rutinas--container">
      <div className="modal-ejercicios-content--container">
        <h4>Seleccionar Ejercicio</h4>
        <p>Lista ejercicios</p>
        <input
          type="text"
          placeholder="Buscar ejercicio"
          value={ejercicioBuscado}
          onChange={(e) => {
            setEjercicioBuscado(e.target.value);
          }}
        />
        <div className="ejercicios--container">
          {ejerciciosFiltrados &&
            ejerciciosFiltrados.map((ejercicio) => (
              <div className="ejercicio--container" key={ejercicio._id} onClick={()=>handleModificarEjercicio(ejercicio)}>
                <h5>{ejercicio.nombre}</h5>
                <p>{ejercicio.descripcion}</p>
                <div className="detalles--container">
                  <p>
                    <span>Grupo Muscular:</span> {ejercicio.leyenda}
                  </p>
                  <p>
                    <span>Tipo:</span> {ejercicio.tipo}
                  </p>
                </div>
              </div>
            ))}
        </div>
        <button onClick={()=>{setEjercicioSeleccionado([]); closeModal();}}>Cerrar</button>
      </div>
    </div>
  );
}

function EditarEjercicio({user, closeModal, openModal, ejercicioSeleccionado, setEjercicioSeleccionado, cargarEjercicios}){
  const [ejercicio,setEjercicio]=React.useState(ejercicioSeleccionado);

  const handleModificarEjercicio = (e) => {
    e.preventDefault();
    let data = JSON.stringify({
      nombre: ejercicio.nombre,
      descripcion: ejercicio.descripcion,
      leyenda: ejercicio.leyenda,
      tipo: ejercicio.tipo,
    });

    let config = {
      method: "patch",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "ejercicio/"+ejercicioSeleccionado._id,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      data: data,
    };

    toast.promise(
      axios.request(config).then((data) => {
        e.target.reset();
        cargarEjercicios();
        closeModal();
        openModal("seleccionar-ejercicio");
        setEjercicioSeleccionado(["editar"]);
      }),
      {
        loading: "Guardando Cambios...",
        success: "Edición realizada con exito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
  };
  const modificarCampo=(campo,valor)=>{
    const newEjer={...ejercicio};
    newEjer[campo]=valor;
    setEjercicio(newEjer);
  }
  return (
      <div className="modal-rutinas--container">
      <div className="modal-ejercicios-content--container">
        <h4>Editar Ejercicio</h4>
        <form onSubmit={handleModificarEjercicio}>
          <div className="input--container">
            <label htmlFor="nombre">Nombre</label>
            <input type="text" id="nombre" name="nombre" value={ejercicio.nombre} onChange={(e) => modificarCampo("nombre",e.target.value)}/>
          </div>
          <div className="input--container">
            <label htmlFor="descripcion">Descripción</label>
            <textarea id="descripcion" name="descripcion" value={ejercicio.descripcion} onChange={(e) => modificarCampo("descripcion",e.target.value)}></textarea>
          </div>
          <div className="input-group--container">
            <div className="input--container">
              <label htmlFor="leyenda">Grupo Muscular</label>
              <input type="text" id="leyenda" name="leyenda" value={ejercicio.leyenda} onChange={(e) => modificarCampo("leyenda",e.target.value)}/>
            </div>
            <div className="input--container">
              <label htmlFor="tipo">Tipo</label>
              <select
                id="tipo"
                name="tipo"
                value={ejercicio.tipo}
                onChange={(e) => modificarCampo("tipo",e.target.value)}
                className="select-tipo-ejercicio"
              >
                <option value="" disabled>
                  Seleccionar Tipo
                </option>
                <option value="cardio">Cardio</option>
                <option value="pesas">Pesas</option>
              </select>
            </div>
          </div>
          <button type="submit">Editar Ejercicio</button>
        </form>
        <button onClick={()=>{
              setEjercicioSeleccionado(["editar"]);
              closeModal();
              openModal("seleccionar-ejercicio");
            }}>Cerrar</button>
      </div>
    </div>
    );
}

function EliminarEjercicio({user, closeModal, openModal, ejercicioSeleccionado, setEjercicioSeleccionado,cargarEjercicios}){
  const eliminarEjercicio = (id) => {
    let config = {
      method: "delete",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "ejercicio/" + id,
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };

    toast.error("Ejercicio eliminado");
    cargarEjercicios();
    setEjercicioSeleccionado(["eliminar"]);
    closeModal();
    openModal("seleccionar-ejercicio");
    
    // toast.promise(axios.request(config), {
    //   loading: "Eliminando...",
    //   success: "Eliminado con exito",
    //   error: (err) => {
    //     return `${err.response.data.msg}`;
    //   },
    // });
  };
    return (
      <div className="modal-rutinas--container">
      <div className="modal-ejercicios-content--container">
        <h4>Eliminar Ejercicio</h4>
        <p>¿Seguro en eliminar este ejercicio ({ejercicioSeleccionado.nombre})?</p>
          <div className="btns">
            <button onClick={()=>eliminarEjercicio(ejercicioSeleccionado._id)}>Eliminar</button>
            <button onClick={()=>{
              setEjercicioSeleccionado(["eliminar"]);
              closeModal();
              openModal("seleccionar-ejercicio");
            }}>Cancelar</button>
          </div>
      </div>
    </div>
    );
}

export default function RutinasAdmin() {
  const { user } = React.useContext(GeneralContext);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalType, setModalType] = React.useState("");
  const [usuariosFiltrados, setUsuariosFiltrados] = React.useState([]);
  const [usuarioBuscado, setUsuarioBuscado] = React.useState("");
  const [usuariosCargados, setUsuariosCargados] = React.useState([]);
  const [tipoGrafica, setTipoGrafica] = React.useState("line"); // Puedes cambiar el tipo de gráfica aquí
  const [selectedYear, setSelectedYear] = React.useState("");
  const [selectedMonth, setSelectedMonth] = React.useState("");
  const [selectedDay, setSelectedDay] = React.useState("");
  const [usuarioActual, setUsuarioActual] = React.useState({}); // Usuario seleccionado para crear, editar o eliminar dieta
  const [ejercicioCargado, setEjercicioCargado] = React.useState({
    ejercicios: [],
  });
  const [ejercicioSeleccionado,setEjercicioSeleccionado] = React.useState(["",]);

  const filtrarUsuariosUsuarioBuscado = () => {
    setUsuariosFiltrados(
      usuariosCargados.filter((usuario) =>
        usuario.nombre.toLowerCase().includes(usuarioBuscado.toLowerCase())
      )
    );
  };

  const cargarEjercicios = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: process.env.REACT_APP_BACKEND_URI + "ejercicio",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    };

    toast.promise(
      axios.request(config).then((response) => {
        setEjercicioCargado({
          ejercicios: response.data.ejercicios,
        });
      }),
      {
        loading: "Cargando Ejercicios...",
        success: "Ejercicios Cargados con exito",
        error: (err) => {
          return `${err.response.data.msg}`;
        },
      }
    );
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
      case "agregar-ejercicio":
        return <AgregarEjercicio closeModal={closeModal} user={user} cargarEjercicios={cargarEjercicios}/>;
      case "seleccionar-ejercicio":
        return <SelectorEjercicio closeModal={closeModal} openModal={openModal} setEjercicioSeleccionado={setEjercicioSeleccionado} ejercicioCargado={ejercicioCargado} ejercicioSeleccionado={ejercicioSeleccionado}/>;
      case "modificar-ejercicio":
        if(ejercicioSeleccionado[0] === "eliminar"){
          return <EliminarEjercicio user={user} closeModal={closeModal} openModal={openModal} ejercicioSeleccionado={ejercicioSeleccionado[1]} setEjercicioSeleccionado={setEjercicioSeleccionado} cargarEjercicios={cargarEjercicios}/>
        }
        else if (ejercicioSeleccionado[0] === "editar"){
          return <EditarEjercicio user={user} closeModal={closeModal} openModal={openModal} ejercicioSeleccionado={ejercicioSeleccionado[1]} setEjercicioSeleccionado={setEjercicioSeleccionado} cargarEjercicios={cargarEjercicios}/>
        }
        return null;
      case "agregar-rutina":
        return (
          <div className="modal-rutinas--container">
            <div className="modal-rutinas-content--container">
              <h4>Agregar Rutina a {usuarioActual.nombre}</h4>
              <CreadorRutinas
                usuario={usuarioActual}
                ejercicios={ejercicioCargado}
                cargarEjercicios={cargarEjercicios}
                setModalOpen={setModalOpen}
              />
              <button onClick={closeModal}>Cerrar</button>
            </div>
          </div>
        );
      case "editar-rutina":
        return (
          <div className="modal-rutinas--container">
            <div className="modal-rutinas-content--container">
              <h4>Editar Rutina de {usuarioActual.nombre}</h4>
              <EditarRutinas
                usuario={usuarioActual}
                ejercicios={ejercicioCargado}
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

  // Funciones Manejo Grafica Cantidad de Rutinas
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
        return (
          new Date(usuario.fecha_rutina).getFullYear().toString() ===
          selectedYear
        );
      });
    }

    if (selectedMonth !== "") {
      filteredData = filteredData.filter((usuario) => {
        return (
          new Date(usuario.fecha_rutina).getMonth() + 1 ===
          parseInt(selectedMonth)
        );
      });
    }

    if (selectedDay !== "") {
      filteredData = filteredData.filter(
        (usuario) =>
          new Date(usuario.fecha_rutina).getDate() === parseInt(selectedDay)
      );
    }

    return filteredData;
  };
  const generateChartData = () => {
    const filteredData = filterData();
    const groupedData = filteredData.reduce((acc, usuario) => {
      const key = usuario.fecha_rutina;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    return {
      labels: Object.keys(groupedData),
      datasets: [
        {
          label: "Cantidad de Rutinas",
          data: Object.values(groupedData),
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
    cargarUsuarios();
    cargarEjercicios();
  }, []);

  return (
    <div id="admin--container">
      <DesktopAdminMenu />
      <div id="admin-rutinas--container">
        <div className="left">
          <div className="up">
            <h3>Gestor de Ejercicios</h3>
            <p>
              En esta sección podrás gestionar los ejercicios de los usuarios.
              Podrás crear, editar y eliminar ejercicios.
            </p>
            <div className="opciones-rapidas--container">
              <button onClick={() => openModal("agregar-ejercicio")}>
                Agregar Ejercicio <i className="bi bi-plus-circle"></i>
              </button>
              <button
                onClick={() => {
                  setEjercicioSeleccionado(["editar",])
                  openModal("seleccionar-ejercicio");
                  //cargarEjercicios();
                }}
              >
                Editar Ejercicio <i className="bi bi-pencil-fill"></i>
              </button>
              <button
                onClick={() => {
                  setEjercicioSeleccionado(["eliminar",])
                  openModal("seleccionar-ejercicio");
                  //cargarEjercicios();
                }}
              >
                Eliminar Ejercicio <i className="bi bi-x-circle"></i>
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
                      <tr key={usuario.id}>
                        <td>{usuario.nombre}</td>
                        <td>
                          <button
                            title="Agregar Rutina"
                            onClick={() => {
                              setUsuarioActual(usuario);
                              openModal("agregar-rutina");
                            }}
                          >
                            <i className="bi bi-plus-circle"></i>
                          </button>
                          <button
                            title="Editar Rutina"
                            onClick={() => {
                              setUsuarioActual(usuario);
                              openModal("editar-rutina");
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
              <h3>Graficas Rutinas</h3>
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
                  {/* Añade opciones de meses según tus datos reales */}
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
                  {/* ... otras opciones de meses */}
                </select>
              )}

              {selectedMonth && (
                <select value={selectedDay} onChange={handleDayChange}>
                  <option value="">Día</option>
                  {/* Añade opciones de días según tus datos reales */}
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
                <Bar data={generateChartData()} />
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
      <Toaster></Toaster>
    </div>
  );
}
