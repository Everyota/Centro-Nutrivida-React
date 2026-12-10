import { Layout } from "../templates/Layout";
import { PerfilContainer } from "../../containers/PerfilContainer";

// Página /mi-perfil (solo para pacientes con sesión iniciada)
export function PerfilPage() {
    return (
        <Layout>
            <PerfilContainer />
        </Layout>
    );
}
