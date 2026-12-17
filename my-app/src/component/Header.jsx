import React from "react";
import { NavLink } from "react-router";
export default function Header() {

    return (
        <div className="m-5 p-5 border-b-2 flex justify-between">
            <h1 className="text-center text-2xl">Acme Group of Companies</h1>
            <ul className="flex">
                <NavLink to='/' className="m-4">Home</NavLink>
                <NavLink to="/about" className="m-4">About</NavLink>
                <NavLink to='/skills' className="m-4">Skills</NavLink>
                <NavLink to="/products" className="m-4">Products</NavLink>
            </ul>
            <button >sign up</button>
        </div>
    )
}