import "./CategoryCard.css";
import { Link } from "react-router";
import { leerImagenDesdeBackend } from "../../utils/imagenes";

// Paleta de colores e íconos que se van turnando entre tarjetas
const estilos = [
    { color: "verde", icono: "bi-apple" },
    { color: "celeste", icono: "bi-droplet-half" },
    { color: "durazno", icono: "bi-egg-fried" },
    { color: "lila", icono: "bi-heart-pulse" },
    { color: "amarillo", icono: "bi-sun" },
    { color: "rosa", icono: "bi-flower1" },
];

export function CategoryCard({ categoria, indice = 0 }) {
    // % hace que al llegar al final de la lista vuelva a empezar
    const estilo = estilos[indice % estilos.length];

    return (
        <article className={`tarjeta-servicio tarjeta-${estilo.color}`}>
            <div className="tarjeta-servicio-imagen">
                <img src={leerImagenDesdeBackend(categoria.imagen)} alt={categoria.nombre} />
                <span className="tarjeta-servicio-icono">
                    <i className={`bi ${estilo.icono}`}></i>
                </span>
            </div>
            <div className="tarjeta-servicio-contenido">
                <h3>{categoria.nombre}</h3>
                <p>{categoria.descripcion}</p>
                <Link to={`/categoria/${categoria.id}`} className="tarjeta-servicio-boton">
                    Ver más <i className="bi bi-arrow-right"></i>
                </Link>
            </div>
        </article>
    )
}
