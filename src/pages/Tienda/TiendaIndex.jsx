import React from "react";
import { useNavigate } from "react-router-dom";
import Prods from "../../assets/jsons/products.json";
import Categorias from "../../assets/jsons/categorias.json";
import Sarms1 from "../../assets/imgs/sarms1.png";
import Sarms2 from "../../assets/imgs/sarms2.png";
import Proteina1 from "../../assets/imgs/proteina1.png";
import MobileTiendaMenu from "../../components/Menus/MobileTiendaMenu";
import "../../scss/Tienda/tiendaIndex.scss";

export default function TiendaIndex() {
  const [width, setWidth] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
  }, []);
  const navigate = useNavigate();
  const nombre = "Josue";
  const Productos = Prods.map((producto) => {
    return {
      id: producto.id,
      nombre: producto.nombre,
      descripcion: producto.descripcion.substring(0, 50),
      precio: producto.precio,
      precioOferta: producto.precioOferta,
      img:
        producto.nombre === "Science Sarms 1"
          ? Sarms1
          : producto.nombre === "Science Sarms 2"
          ? Sarms2
          : Proteina1,
    };
  });
  const [filteredProductos, setFilteredProductos] = React.useState(Productos);
  const [search, setSearch] = React.useState("");
  return (
    <React.Fragment>
      <div id="tienda-index">
        <div className="header--container">
          <div className="first-row">
            <h3>Hola, {nombre}</h3>
            <i
              className="bi bi-arrow-left-circle-fill"
              onClick={() => navigate("/")}
            ></i>
          </div>
          <div className="second-row">
            <input
              className="search--input"
              type="text"
              placeholder="Busca Tus Productos Favoritos"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (e.target.value === "") {
                  setFilteredProductos(Productos);
                } else {
                  setFilteredProductos(
                    Productos.filter((producto) =>
                      producto.nombre
                        .toLowerCase()
                        .includes(e.target.value.toLowerCase())
                    )
                  );
                }
              }}
            />
          </div>
        </div>
        <div className="productos--container">
          {filteredProductos.length > 0 ? (
            filteredProductos.map((producto) => {
              return (
                <div
                  className="producto--box"
                  key={producto.id}
                  onClick={() => navigate(`productos/${producto.id}`)}
                >
                  <img
                    src={producto.img}
                    alt={`imagen producto ${producto.nombre}`}
                  />
                  <h3>{producto.nombre}</h3>
                  {producto.precio !== producto.precioOferta ? (
                    <div className="precio--container">
                      <p className="precio--oferta">${producto.precioOferta}</p>
                      <p className="precio--normal">${producto.precio}</p>
                    </div>
                  ) : (
                    <div className="precio--container">
                      <p className="precio--oferta">${producto.precio}</p>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="producto--box-solo">
              <h3>No hay productos que concuerden con la busqueda</h3>
            </div>
          )}
        </div>
        <div className="categorias--section">
          <h3>Categorias</h3>
          <div className="categorias--container">
            {Categorias.map((categoria) => {
              return (
                <div
                  className="categoria--box"
                  key={categoria.id}
                  onClick={() => navigate(`categorias/${categoria.id}`)}
                >
                  <div className="left">
                    <i className={`${categoria.icon}`}></i>
                  </div>
                  <div className="right">
                    <h3>{categoria.nombre}</h3>
                    <p>{categoria["cantidaProductos"]} Productos</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="productos-destacados--container">
          <div className="titles--container">
            <h3>Productos Destacados</h3>
            <h3 onClick={() => navigate("productos")}>Ver más</h3>
          </div>
          <div className="productos-destacado--container">
            {Productos.map((producto) => {
              return (
                <div className="producto-destacado-box" key={producto.id}>
                  <div
                    className="left"
                    onClick={() => navigate(`productos/${producto.id}`)}
                  >
                    <img
                      src={producto.img}
                      alt={`imagen producto ${producto.nombre}`}
                    />
                  </div>
                  <div className="rigth">
                    <h3>{producto.nombre}</h3>
                    <p>{producto.descripcion}</p>
                    <div className="last-row--container">
                      {producto.precio !== producto.precioOferta ? (
                        <>
                          <p className="precio--oferta">${producto.precioOferta}</p>
                          <p className="precio--normal">${producto.precio}</p>
                        </>
                      ) : (
                        <p className="precio--oferta">${producto.precio}</p>
                      )}
                      <button className="btn--comprar">
                        <i className="bi bi-cart-plus"></i>Comprar
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {width < 550 ? <MobileTiendaMenu /> : null}
      {width >= 550 ? (
        <div id="overlay-computador">
          <h1>AUN NO DISPONIBLE SI NO ES EN CELULAR O TABLET</h1>
          <button onClick={() => navigate("/")}>VOLVER</button>
        </div>
      ) : null}
    </React.Fragment>
  );
}
