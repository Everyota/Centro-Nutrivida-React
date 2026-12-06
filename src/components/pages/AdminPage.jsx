import { useState } from "react";
import { Layout } from "../templates/Layout";
import { AdminCategoriasContainer } from "../../containers/AdminCategoriasContainer";
import { AdminServiciosContainer } from "../../containers/AdminServiciosContainer";


export function AdminPage() {
    // Cuando cambian las categorías, aumenta este número y el selector de servicios se actualiza
    const [versionCategorias, setVersionCategorias] = useState(0);

   

    return (
        <Layout>
            <section id="administracion" className="seccion contenedor">
                <h2>Administración</h2>
                <p>Gestione las categorías y los servicios que se muestran en el sitio.</p>

                <div className="seccion">
                    <AdminCategoriasContainer
                        alCambiar={() => setVersionCategorias((v) => v + 1)}
                    />
                </div>

                <div className="seccion">
                    <AdminServiciosContainer versionCategorias={versionCategorias} />
                </div>
            </section>
        </Layout>
    )
}
