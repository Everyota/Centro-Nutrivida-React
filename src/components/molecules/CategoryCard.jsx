import { ButtonLink } from "../atoms/ButtonLink";
import { leerImagenDesdeBackend } from "../../utils/imagenes";

export function CategoryCard({ categoria }) {
    return (
        <article className="producto">
            <img src={leerImagenDesdeBackend(categoria.imagen)} alt={categoria.nombre} />
            <div className="producto-contenido">
                <h3>{categoria.nombre}</h3>
                <p>{categoria.descripcion}</p>
                <ButtonLink href={`/categoria/${categoria.id}`}>
                    Ver más
                </ButtonLink>
            </div>

        </article>
    )
}