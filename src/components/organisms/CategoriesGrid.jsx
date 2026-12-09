import { CategoryCard } from "../molecules/CategoryCard";

export function CategoriesGrid({ categories }) {

    return (
        <>
            {categories.map((c, i) => (
                <CategoryCard
                    key={c.id}
                    categoria={c}
                    indice={i} // la posición sirve para elegir el color de la tarjeta
                />
            ))}
        </>
    )
}
