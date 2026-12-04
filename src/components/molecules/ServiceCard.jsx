import { Button } from "../atoms/Button";
import { leerImagenDesdeBackend } from "../../utils/imagenes";

export function ServiceCard({ servicio, agendar }) {
    return (
        <article className="producto">
            <img src={leerImagenDesdeBackend(servicio.imagen)} alt={servicio.nombre} />
            <div className="producto-contenido">
                <h3>{servicio.nombre}</h3>
                <p className="precio">${servicio.precio.toLocaleString("es-CL")}</p>
                <p>{servicio.descripcion}</p>
                <Button onClick={() => agendar(servicio)}>
                    Agendar
                </Button>
            </div>
        </article>
    )
}