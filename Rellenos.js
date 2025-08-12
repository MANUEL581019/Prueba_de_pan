
import { ingredientes, obtenerIngredientes } from './ingredientes.js';

ingredientes.push(...obtenerIngredientes());

export const rellenos = [
    {
        nombreRelleno: "Crema pastelera", 
        ingredientesDeRelleno : [
            {nombre: "Azúcar", cantidad: 1000, unidad: "g"},
            {nombre: "Yemas", cantidad: 500, unidad: "g"},
            {nombre: "Mantequilla", cantidad: 50, unidad: "ml"}, 
            {nombre: "Maicena", cantidad: 100, unidad: "g"},
            {nombre: "Leche", cantidad: 1000, unidad: "ml"},	
        ],
    }, 

    {
        nombreRelleno: "Tarta de queso",
        ingredientesDeRelleno : [
            {nombre: "Fresa", cantidad: 1000, unidad: "g"},
            {nombre: "Azúcar", cantidad: 1000, unidad: "g"},
        ],
    }, 
    {
        nombreRelleno: "Crema pastelera de stevia",
        ingredientesDeRelleno : [
            {nombre: "Mora", cantidad: 1000, unidad: "g"},
            {nombre: "Azúcar", cantidad: 1000, unidad: "g"},
        ],
    }, 
    {
        nombreRelleno: "Cubierta chocolate para concha",
        ingredientesDeRelleno : [
            {nombre: "Agual", cantidad: 1000, unidad: "ml"},
            {nombre: "Azúcar", cantidad: 1000, unidad: "g"},
        ],
    },
    {
        nombreRelleno: "Relleno de piña",
        ingredientesDeRelleno : [
            {nombre: "Fresa", cantidad: 1000, unidad: "g"},
            {nombre: "Azúcar", cantidad: 1000, unidad: "g"},
        ],
    }, 
    {
        nombreRelleno: "Crema de chocolate con leche",
        ingredientesDeRelleno : [
            {nombre: "Mora", cantidad: 1000, unidad: "g"},
            {nombre: "Azúcar", cantidad: 1000, unidad: "g"},
        ],
    },
];


 

