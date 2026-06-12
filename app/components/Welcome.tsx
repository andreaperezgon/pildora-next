"use client";
import {useState} from "react";
export default function Welcome () {
const [mostrar, setMostrar] = useState (false) ;
return (
    <div>
        <button onClick={() => setMostrar(!mostrar)}>
            {mostrar ? "Ocultar informacion" : "Mostrar información"}
        </button>
        {mostrar && (
            <div>
                <h2>hola hola</h2>
                <p>si leeis esto es que está funcionando</p>
                </div>
        )}
    </div>
);
}