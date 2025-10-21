import React from "react";
import { GeneralContext } from "../../context/Index";
import MobileTiendaMenu from "../../components/Menus/MobileTiendaMenu";
import Regreso from "../../assets/imgs/regreso-rojo.png";
import Edit from "../../assets/imgs/edit-rojo.png";
import DefaultUser from "../../assets/imgs/default-user.jpeg";
import Usuario from "../../assets/jsons/usuario.json";
import "../../scss/Tienda/perfil.scss";

export default function Perfil() {
  const { user, setUser } = React.useContext(GeneralContext);
  const [width, setWidth] = React.useState(window.innerWidth);
  const [iniciarSesion, setIniciarSesion] = React.useState(true);
  const [nombre, setNombre] = React.useState("");
  const [correo, setCorreo] = React.useState("");
  const [telefono, setTelefono] = React.useState("");
  const [direccion, setDireccion] = React.useState("");
  const [editable, setEditable] = React.useState(false);
  const simularcargarUsuarioAPI = () => {
    setNombre(Usuario.nombre);
    setCorreo(Usuario.correo);
    setTelefono(Usuario.telefono);
    setDireccion(Usuario.direccion);
  };
  const handleLoginFormSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.elements.email.value;
    const password = e.target.elements.password.value;
    console.log(`Email: ${email} Password: ${password}`);
    setUser({nombre:"Mateo Flores",correo:"mateo.flores@ucuenca.edu.ec",telefono:"+593986493415",direccion:"Retorno 2 y Ramayana",email,password})
    setNombre("Mateo Flores");
    setCorreo("mateo.flores@ucuenca.edu.ec");
    setTelefono("+593986493415");
    setDireccion("Retorno 2 y Ramayana");

    // const response = await fetch('http://localhost:5000/login', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ email, password }),
    // });

    // if (response.ok) {
    //   const data = await response.json();
    //   console.log(data);
    //   // Aquí puedes manejar la respuesta del servidor
    // } else {
    //   console.error('Error:', response.status, response.statusText);
    // }
  };
  const handleRegisterFormSubmit = async (e) => {
    e.preventDefault();
    const nombre = e.target.elements.nombre.value;
    const telefono = e.target.elements.telefono.value;
    const email = e.target.elements.email.value;
    const direccion = e.target.elements.direccion.value;
    const password = e.target.elements.password.value;
    console.log(`Nombre: ${nombre}, Telefono: ${telefono}, Email: ${email}, Direccion: ${direccion} Password: ${password}`);
    setUser({nombre:nombre,email:email,telefono:telefono,direccion:direccion,password})
    setNombre(nombre);
    setCorreo(email);
    setTelefono(telefono);
    setDireccion(direccion);

    // const response = await fetch('http://localhost:5000/login', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({ email, password }),
    // });

    // if (response.ok) {
    //   const data = await response.json();
    //   console.log(data);
    //   // Aquí puedes manejar la respuesta del servidor
    // } else {
    //   console.error('Error:', response.status, response.statusText);
    // }
  };
  const simularEnvioDatos = () => {};
  const handleEditClick = () => {
    if (editable) {
      simularEnvioDatos();
      setEditable(false);
    } else {
      setEditable(true);
    }
  };
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    simularcargarUsuarioAPI();
    window.addEventListener("resize", handleResize);
  }, []);
  return (
    <React.Fragment>
      {user ? (
        <div id="perfil">
          <div className="header">
            <img src={Regreso} alt="boton de regreso" />
            <h2>Perfil</h2>
            <img
              src={Edit}
              alt="botn editar"
              onClick={() => handleEditClick()}
            />
          </div>
          <div className="user">
            <img src={DefaultUser} alt="defaul user icon" />
            <input
              type="text"
              placeholder="Nombre"
              readOnly={!editable}
              className={editable ? "nombre-editable" : "nombre-read-only"}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>
          <div className="info">
            <div className="info__item">
              <div className="left">
                <i className="bi bi-envelope-fill"></i>
              </div>
              <div className="right">
                <h3>Correo</h3>
                <input
                  type="text"
                  placeholder="Correo"
                  readOnly={!editable}
                  className={editable ? "texts-editable" : "texts-read-only"}
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                />
              </div>
            </div>
            <div className="info__item">
              <div className="left">
                <i className="bi bi-phone-fill"></i>
              </div>
              <div className="right">
                <h3>Telefono</h3>
                <input
                  type="phone"
                  placeholder="Telefono"
                  value={telefono}
                  className={editable ? "texts-editable" : "texts-read-only"}
                  onChange={(e) => setTelefono(e.target.value)}
                />
              </div>
            </div>
            <div className="info__item">
              <div className="left">
                <i className="bi bi-pin-map-fill"></i>
              </div>
              <div className="right">
                <h3>Direccion</h3>
                <textarea
                  type="text"
                  placeholder="Direccion"
                  value={direccion}
                  className={editable ? "texts-editable" : "texts-read-only"}
                  onChange={(e) => setDireccion(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div id="perfil-no-loggeado">
          {iniciarSesion ? (
            <div className="iniciar-sesion--container">
              <h2>Inicia sesion</h2>
              <form onSubmit={handleLoginFormSubmit}>
                <label>Correo o Telefono</label>
                <input
                  type="email"
                  placeholder="example@prueba.com || +593999999999"
                  name="email"
                />
                <label>Contraseña</label>
                <input
                  type="password"
                  placeholder="*********"
                  name="password"
                />
                <button type="submit">
                  Iniciar sesion
                </button>
              </form>
              <button onClick={() => setIniciarSesion(false)}>
                O deseas registrarte?
              </button>
            </div>
          ) : (
            <div className="iniciar-sesion--container">
              <h2>Registrate</h2>
              <form onSubmit={handleRegisterFormSubmit}>
                <label>Nombre</label>
                <input
                  type="text"
                  placeholder="Jhon Doe"
                  name="nombre"
                />
                <label>Correo</label>
                <input
                  type="email"
                  placeholder="example@prueba.com"
                  name="email"
                />
                <label>Telefono</label>
                <input
                  type="phone"
                  placeholder="+593999999999"
                  name="telefono"
                />
                <label>Direccion</label>
                <textarea
                  type="text"
                  placeholder="Direccion"
                  name="direccion"
                />
                <label>Contraseña</label>
                <input
                  type="password"
                  placeholder="*********"
                  name="password"
                />
                <button type="submit">
                  Registrarme
                </button>
              </form>
              <button onClick={() => setIniciarSesion(true)}>
                O deseas iniciar sesion?
              </button>
            </div>
          )}
        </div>
      )}
      {width < 550 ? <MobileTiendaMenu /> : null}
    </React.Fragment>
  );
}
