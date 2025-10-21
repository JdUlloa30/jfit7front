/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import DesktopAdminMenu from "../../components/Menus/DesktopAdminMenu";
import "../../scss/Admin/estadisticasAdmin.scss";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { GeneralContext } from "../../context/Index";
import { Line, Bar } from "react-chartjs-2";

function GraficaUsuarios({ usuarios }) {
  const [selectedYear, setSelectedYear] = React.useState("");
  const [listaAnios, setListaAnios] = React.useState([]);
  const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  // Funciones Manejo Grafica Cantidad de Rutinas
  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const countUsuarios = () => {
    let filteredData = usuarios;

    //Agrupar los usuarios por año
    const groupedData = filteredData.reduce((acc, usuario) => {
      if (
        usuario.membresia.fecha_inicio !== undefined &&
        !isNaN(new Date(usuario.membresia.fecha_inicio).getFullYear()) &&
        (usuario.membresia.fechas_renovaciones === undefined ||
          usuario.membresia.fechas_renovaciones.length === 0)
      ) {
        const key = new Date(usuario.membresia.fecha_inicio)
          .getFullYear()
          .toString();
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      } else if (
        usuario.membresia.fechas_renovaciones !== undefined &&
        usuario.membresia.fechas_renovaciones.length > 0
      ) {
        if (
          usuario.membresia.fechas_renovaciones[0].fecha !== undefined &&
          !isNaN(
            new Date(
              usuario.membresia.fechas_renovaciones[0].fecha
            ).getFullYear()
          )
        ) {
          const key = new Date(usuario.membresia.fechas_renovaciones[0].fecha)
            .getFullYear()
            .toString();
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        }
        return acc;
      }
      return acc;
    }, {});

    //Acumular los usuarios de años anteriores
    const anios = Object.keys(groupedData).sort(); //Años ordenados
    if (anios.length > 0) {
      //Acumular los usuarios de años anteriores
      for (let i = 0; i < anios.length; i++) {
        if (i > 0) {
          groupedData[anios[i]] =
            groupedData[anios[i]] + groupedData[anios[i - 1]];
        }
      }
    }

    //Verificar si se selecciono un año especifico
    if (selectedYear !== "") {
      filteredData = usuarios;
      filteredData = filteredData.filter((usuario) => {
        if (
          usuario.membresia.fecha_inicio !== undefined &&
          !isNaN(new Date(usuario.membresia.fecha_inicio).getFullYear()) &&
          (usuario.membresia.fechas_renovaciones === undefined ||
            usuario.membresia.fechas_renovaciones.length === 0)
        ) {
          //El usuario no tiene renovaciones, es su primer registro
          return (
            new Date(usuario.membresia.fecha_inicio)
              .getFullYear()
              .toString() === selectedYear
          );
        } else if (
          usuario.membresia.fechas_renovaciones !== undefined &&
          usuario.membresia.fechas_renovaciones.length > 0
        ) {
          //Si tiene renovaciones
          //Se toma la primera renovacion para saber conocer su primer registro en el sistema
          return (
            new Date(usuario.membresia.fechas_renovaciones[0].fecha)
              .getFullYear()
              .toString() === selectedYear
          );
        } else {
          //El usuario no cumple con las condiciones anteriores
          return false;
        }
      });
      //Agrupar los usuarios por mes
      const grupoMes = filteredData.reduce((acc, usuario) => {
        if (
          usuario.membresia.fecha_inicio !== undefined &&
          !isNaN(new Date(usuario.membresia.fecha_inicio).getFullYear()) &&
          (usuario.membresia.fechas_renovaciones === undefined ||
            usuario.membresia.fechas_renovaciones.length === 0)
        ) {
          //El usuario no tiene renovaciones, es su primer registro
          const key =
            meses[new Date(usuario.membresia.fecha_inicio).getMonth()];
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        } else if (
          //El usuario tiene renovaciones
          usuario.membresia.fechas_renovaciones !== undefined &&
          usuario.membresia.fechas_renovaciones.length > 0
        ) {
          const key =
            meses[
              new Date(
                usuario.membresia.fechas_renovaciones[0].fecha
              ).getMonth()
            ];
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        }
        return acc;
      }, {});
      //Acumular los usuarios en cada mes
      if (meses.length > 0) {
        //Acumular los usuarios de meses anteriores
        for (let i = 0; i < meses.length; i++) {
          if (
            i > 0 &&
            grupoMes[meses[i]] !== undefined &&
            grupoMes[meses[i - 1]] !== undefined
          ) {
            //Validar si el mes actual y el mes anterior tienen usuarios
            grupoMes[meses[i]] = grupoMes[meses[i]] + grupoMes[meses[i - 1]];
          }
        }
      }
      //Acumular los usuarios de años anteriores
      if (groupedData[parseInt(selectedYear) - 1] !== undefined) {
        //Validar si hay usuarios de años anteriores
        Object.keys(grupoMes).forEach((key) => {
          grupoMes[key] += groupedData[parseInt(selectedYear) - 1];
        });
      }
      return grupoMes; //Retornar los usuarios agrupados por mes
    }
    return groupedData; //Retornar los usuarios agrupados por año
  };

  const countRenovaciones = () => {
    let filteredData = usuarios;

    //Agrupar los usuarios por año
    const groupedData = filteredData.reduce((acc, usuario) => {
      if (
        usuario.membresia.fechas_renovaciones !== undefined &&
        usuario.membresia.fechas_renovaciones.length > 0
      ) {
        usuario.membresia.fechas_renovaciones.forEach((renovacion) => {
          const key = new Date(renovacion.fecha).getFullYear().toString();
          acc[key] = (acc[key] || 0) + 1;
        });
        return acc;
      }
      return acc;
    }, {});

    //Verificar si se selecciono un año especifico
    if (selectedYear !== "") {
      filteredData = usuarios;
      filteredData = filteredData.filter((usuario) => {
        return (
          usuario.membresia.fechas_renovaciones !== undefined &&
          usuario.membresia.fechas_renovaciones.length > 0
        );
      });
      //Agrupar los usuarios por mes
      const grupoMes = filteredData.reduce((acc, usuario) => {
        usuario.membresia.fechas_renovaciones.forEach((renovacion) => {
          if (
            new Date(renovacion.fecha).getFullYear().toString() === selectedYear
          ) {
            const key = meses[new Date(renovacion.fecha).getMonth()];
            acc[key] = (acc[key] || 0) + 1;
          }
        });
        return acc;
      }, {});
      return grupoMes; //Retornar los usuarios agrupados por mes
    }
    return groupedData; //Retornar los usuarios agrupados por año
  };

  const generateContarUsuarios = () => {
    const conteoUsuarios = countUsuarios();
    const conteoRenovaciones = countRenovaciones();
    const labels = selectedYear !== "" ? meses : Object.keys(conteoUsuarios);
    return {
      labels: labels,
      datasets: [
        {
          label: "Total de usuarios",
          data: conteoUsuarios,
          backgroundColor: "rgba(255, 0, 0, 0.2)",
          borderColor: "rgba(255, 0, 0, 1)",
          borderWidth: 1,
        },
        {
          label: "Cantidad de renovaciones de membresias",
          data: conteoRenovaciones,
          backgroundColor: "rgba(0, 42, 255, 0.2)",
          borderColor: "rgba(0, 42, 255, 1)",
          borderWidth: 1,
        },
      ],
    };
  };
  const obtenerListaAnios = () => {
    let fechas = usuarios
      .filter((usuario) => usuario.membresia.fecha_inicio !== undefined)
      .map((usuario) => usuario.membresia.fecha_inicio);
    const usuarios2 = usuarios.filter(
      (usuario) => usuario.membresia.fechas_renovaciones
    );
    fechas = fechas.concat(
      usuarios2.map((usuario) =>
        usuario.membresia.fechas_renovaciones.map((fecha) => fecha.fecha).flat()
      )
    );
    let anios = fechas
      .map((fecha) => new Date(fecha).getFullYear())
      .filter((anio) => !isNaN(anio));
    let anioMenor = Math.min(...anios);
    let anioActual = new Date().getFullYear();
    setListaAnios(
      Array.from(
        { length: anioActual - anioMenor + 1 },
        (_, i) => anioMenor + i
      )
    );
  };

  //Opciones de la grafica
  const options = {
    scales: {
      y: {
        min: 0,
        stepSize: 1,
      },
      x: {},
    },
  };

  React.useEffect(() => {
    obtenerListaAnios();
    //console.log("usuarios", usuarios);
  }, [usuarios]);

  return (
    <>
      <div className="head--container">
        <h3>Total de Usuarios vs Renovaciones en el tiempo</h3>
      </div>
      <div className="filter-dropdowns--container">
        <select value={selectedYear} onChange={handleYearChange}>
          <option value="">Año</option>
          {listaAnios.map((anio) => (
            <option key={anio} value={anio}>
              {anio}
            </option>
          ))}
        </select>
      </div>
      <div className="graficas--container">
        <Line data={generateContarUsuarios()} options={options} />
      </div>
    </>
  );
}

function GraficaMembresias({ usuarios }) {
  const [selectedYear, setSelectedYear] = React.useState("");
  const [selectedTipo, setSelectedTipo] = React.useState("");
  const [listaAnios, setListaAnios] = React.useState([]);
  const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  // Funciones Manejo Grafica Cantidad de Rutinas
  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const handleTipoChange = (event) => {
    setSelectedTipo(event.target.value);
  };

  const countMembresias = () => {
    //Agrupar los usuarios por año
    const groupedData = usuarios.reduce((acc, usuario) => {
      if (usuario.membresia && usuario.membresia.tipo === selectedTipo) {
        if (
          usuario.membresia.fecha_inicio !== undefined &&
          !isNaN(new Date(usuario.membresia.fecha_inicio).getFullYear())
        ) {
          const key = new Date(usuario.membresia.fecha_inicio)
            .getFullYear()
            .toString();
          acc[key] = (acc[key] || 0) + 1;
        }
        const renovaciones = usuario.membresia.fechas_renovaciones;
        if (renovaciones !== undefined && renovaciones.length > 0) {
          renovaciones.forEach((renovacion) => {
            const key = new Date(renovacion.fecha).getFullYear().toString();
            acc[key] = (acc[key] || 0) + 1;
          });
        }
        return acc;
      }
      return acc;
    }, {});
    //Verificar si se selecciono un año especifico
    if (selectedYear !== "") {
      //Agrupar los usuarios por mes
      const grupoMes = usuarios.reduce((acc, usuario) => {
        if (usuario.membresia && usuario.membresia.tipo === selectedTipo) {
          if (
            usuario.membresia.fecha_inicio !== undefined &&
            !isNaN(new Date(usuario.membresia.fecha_inicio).getFullYear()) &&
            new Date(usuario.membresia.fecha_inicio).getFullYear() ===
              parseInt(selectedYear)
          ) {
            const key =
              meses[new Date(usuario.membresia.fecha_inicio).getMonth()];
            acc[key] = (acc[key] || 0) + 1;
          }
          const renovaciones = usuario.membresia.fechas_renovaciones;
          if (renovaciones !== undefined && renovaciones.length > 0) {
            renovaciones.forEach((renovacion) => {
              if (
                new Date(renovacion.fecha).getFullYear() ===
                parseInt(selectedYear)
              ) {
                const key = meses[new Date(renovacion.fecha).getMonth()];
                acc[key] = (acc[key] || 0) + 1;
              }
            });
          }
          return acc;
        }
        return acc;
      }, {});
      return grupoMes; //Retornar los usuarios agrupados por mes
    }
    return groupedData; //Retornar los usuarios agrupados por año
  };

  const generateContarMembresias = () => {
    const conteoMembresias = countMembresias();
    const labels = selectedYear !== "" ? meses : Object.keys(conteoMembresias);
    return {
      labels: labels,
      datasets: [
        {
          label: "Cantidad de Membresias (" + selectedTipo + ")",
          data: conteoMembresias,
          backgroundColor: "rgba(255, 119, 0, 0.2)",
          borderColor: "rgb(255, 119, 0)",
          borderWidth: 1,
        },
      ],
    };
  };

  const obtenerListaAnios = () => {
    let fechas = usuarios
      .filter((usuario) => usuario.membresia.fecha_inicio !== undefined)
      .map((usuario) => usuario.membresia.fecha_inicio);
    const usuarios2 = usuarios.filter(
      (usuario) => usuario.membresia.fechas_renovaciones
    );
    fechas = fechas.concat(
      usuarios2.map((usuario) =>
        usuario.membresia.fechas_renovaciones.map((fecha) => fecha.fecha).flat()
      )
    );
    let anios = fechas
      .map((fecha) => new Date(fecha).getFullYear())
      .filter((anio) => !isNaN(anio));
    let anioMenor = Math.min(...anios);
    let anioActual = new Date().getFullYear();
    setListaAnios(
      Array.from(
        { length: anioActual - anioMenor + 1 },
        (_, i) => anioMenor + i
      )
    );
  };

  //Opciones de la grafica
  const options = {
    scales: {
      y: {
        min: 0,
        stepSize: 1,
      },
      x: {},
    },
  };

  React.useEffect(() => {
    obtenerListaAnios();
    //console.log("usuarios", usuarios);
  }, [usuarios]);

  return (
    <>
      <div className="head--container">
        <h3>Cantidad de Membresias por Tipo</h3>
      </div>
      <div className="filter-dropdowns--container">
        <select value={selectedTipo} onChange={handleTipoChange}>
          <option value="" disabled>
            Tipo de Membresia
          </option>
          <option value="sin_membresia">Sin Membresia</option>
          <option value="basica">Básica</option>
          <option value="media">Media</option>
          <option value="premium">Premium</option>
        </select>

        <select value={selectedYear} onChange={handleYearChange}>
          <option value="">Año</option>
          {listaAnios.map((anio) => (
            <option key={anio} value={anio}>
              {anio}
            </option>
          ))}
        </select>
      </div>
      <div className="graficas--container">
        <Bar data={generateContarMembresias()} options={options} />
      </div>
    </>
  );
}

function Kpis({ usuarios }) {
  const getMetrica1 = () => {
    //Porcentaje de usuarios con membresia
    if(usuarios.length === 0) return 0;

    const usuariosConMembresia = usuarios.reduce((acc, usuario) => {
      if (Object.keys(usuario.membresia).length > 0 && usuario.membresia.tipo !== "sin_membresia") {
        acc++;
      }
      return acc;
    }, 0);
    return Math.round((usuariosConMembresia/usuarios.length)*100,1);
  }

  const getMetrica2=()=>{
    //Promedio de renovaciones
    if(usuarios.length === 0) return 0;
    const usuariosConRenovaciones = usuarios.filter(usuario=>usuario.membresia.fechas_renovaciones !== undefined && usuario.membresia.fechas_renovaciones.length > 0);
    const promedioRenovaciones = usuariosConRenovaciones.reduce((acc,usuario)=>{
      acc+=usuario.membresia.fechas_renovaciones.length;
      return acc;
    },0);
    return Math.round(promedioRenovaciones/usuariosConRenovaciones.length,1);
  }

  const getMetrica3=()=>{
    //Cantidad de usuarios nuevos
    const mes=new Date().getMonth;
    const anio=new Date().getFullYear();
    if (usuarios.length === 0) return 0;
    const numeroUsuariosNuevos = usuarios.reduce((acc,usuario)=>{
      if(usuario.membresia.fecha_inicio !== undefined && (usuario.membresia.fechas_renovaciones === undefined || usuario.membresia.fechas_renovaciones.length === 0) && new Date(usuario.membresia.fecha_inicio).getMonth() === mes && new Date(usuario.membresia.fecha_inicio).getFullYear() === anio){
        acc++;
      }
      return acc;
    },0);
    return numeroUsuariosNuevos;
  }

  return (
    <div className="kpis-section--container">
      <div className="kpi">
        <p>{getMetrica1()}%</p>
        <h4>Usuarios con Membresia</h4>
      </div>
      <div className="kpi">
        <p>{getMetrica2()} Renovaciones</p>
        <h4>Promedio por Usuario</h4>
      </div>
      <div className="kpi">
        <p>{getMetrica3()}</p>
        <h4>Nuevos Usuarios este Mes</h4>
      </div>
    </div>
  );
}

export default function EstadisticasAdmin() {
  const [usuariosCargados, setUsuariosCargados] = React.useState([]);
  const { user } = React.useContext(GeneralContext);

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
  React.useEffect(() => {
    cargarUsuarios();
    console.log(
      usuariosCargados
        .filter((usuario) => Object.keys(usuario.membresia).length === 0)
        .map((usuario) => usuario._id)
    );
  }, []);
  return (
    <div id="admin--container">
      <DesktopAdminMenu />
      <div id="admin-estadisticas--container">
        <div className="left">
          <div className="up">
            <h3>Estadísticas Generales</h3>
            <p>
              En esta sección se resume el estado de los usuarios y sus
              membresias a través de diferentes métricas y gráficas.
            </p>
            <Kpis usuarios={usuariosCargados} />
          </div>
          <div className="down">
            <h5>
              ESTADISTICAS DE PROYECCION SIGUENTE MES EN BASE A DATOS ACTUALES,
              SOLO DISPONIBLE CON UN MINIMO DE 3 MESES
            </h5>
          </div>
        </div>
        <div className="rigth">
          <div className="up">
            <GraficaUsuarios usuarios={usuariosCargados} />
          </div>
          <div className="down">
            <GraficaMembresias usuarios={usuariosCargados} />
          </div>
        </div>
      </div>
      <Toaster></Toaster>
    </div>
  );
}
