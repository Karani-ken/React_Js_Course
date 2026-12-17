import React from "react";

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="border-t-2 m-5 p-5">
            <p className="text-center text-lg">&copy; All rights Reserved Copyright {year}</p>
        </footer>
    )
}