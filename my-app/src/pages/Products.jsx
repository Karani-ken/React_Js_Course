import ProductCard from "../component/ProductCard";
const products = [
    { id: 1, name: "Wireless Mouse", price: 1500, stock: 42 },
    { id: 2, name: "Mechanical Keyboard", price: 6800, stock: 15 },
    { id: 3, name: "USB-C Hub", price: 3200, stock: 28 },
    { id: 4, name: "27-inch Monitor", price: 24500, stock: 9 },
    { id: 5, name: "Laptop Stand", price: 2400, stock: 33 },
    { id: 6, name: "Webcam 1080p", price: 4100, stock: 0 }
];

export default function ProductPage() {
    return (
        <section>
            <h1 className="text-center">Shop now</h1>
            <div className="flex justify-around m-5">
                {
                    products.map(product =>
                        <ProductCard id={product.id} name={product.name} price={product.price} stock={product.stock} />)
                }

            </div>
        </section>
    )
}