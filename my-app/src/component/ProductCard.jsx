
export default function ProductCard({ id, name, price, stock }) {

    return (
        <div className="border rounded-lg p-4 shadow-xl">
            <h1>{name}</h1>
            <h3>{price}</h3>
            <p>{stock < 0 ? "Out of Stock" : "Available"}</p>
        </div>
    )
}