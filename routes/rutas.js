import { Router } from "express";
// Cambiamos las funciones que importamos y de dónde
import {
  nuevoJuego, 
  mostrarJuegos, 
  buscarJuegoPorId, 
  editarJuego, 
  borrarJuego, 
  buscarJuego,
  nuevaPlataforma,     // <-- Nueva función para la colección 2
  mostrarPlataformas   // <-- Nueva función para la colección 2
} from "../BD/juegoBD.js"; // <-- Apuntamos al nuevo archivo BD
const router = Router();

// Ruta principal, ahora renderiza la vista 'home'
router.get("/", function (req, res){
  res.render("home", { titulo: "Bienvenido" });
});

// Ruta para mostrar el formulario de agregar juego (antes era /c)
router.get("/agregarJuego", async (req, res) => {
  // Buscamos las plataformas para pasarlas al formulario
  const plataformasBD = await mostrarPlataformas();
  res.render("agregarJuego", { plataformasBD }); // Nueva vista
});

// Ruta para recibir el formulario de juego nuevo (antes /contactanos)
router.post("/agregarJuego",async function(req, res){
  // Los datos ahora son de un juego
  console.log("Datos recibidos:", req.body);
  const respuestaMongo = await nuevoJuego(req.body);
  console.log(respuestaMongo);
  res.redirect("/mostrarJuegos"); // Redirigimos a la lista de juegos
})

// Ruta para ver todos los juegos (antes /mostrarContactos)
router.get("/mostrarJuegos",async function(req,res){
  const juegosBD = await mostrarJuegos();
  res.render("mostrarJuegos", {juegosBD}); // Vista renombrada
})

// Ruta para ver el formulario de edición (antes /editar/:id)
router.get("/editar/:id", async function(req,res){
  const id = req.params.id;
  const juegoBD = await buscarJuegoPorId(id);
  const plataformasBD = await mostrarPlataformas(); // También pasamos las plataformas
  res.render("editarJuego",{juegoBD, plataformasBD}); // Vista renombrada
})

// Ruta para recibir el formulario de edición (antes /editarContacto)
router.post("/editarJuego", async function(req,res){
  const respuestaMongo = await editarJuego(req.body);
  console.log(respuestaMongo);
  res.redirect("/mostrarJuegos");
})

// Ruta para borrar (antes /borrar/:id)
router.get("/borrar/:id", async function(req, res){
  const id = req.params.id;
  const respuestaMongo = await borrarJuego(id);
  res.redirect("/mostrarJuegos");
})

// Ruta para buscar (antes /buscarContacto)
router.post("/buscarJuego", async function(req,res){
  const titulo = req.body.titulo; // Buscamos por 'titulo'
  const juegosBD = await buscarJuego(titulo);
  res.render("mostrarJuegos", {juegosBD: juegosBD}); // Reusamos la vista
})


// --- RUTAS NUEVAS PARA LA COLECCIÓN 2 (Plataformas) ---
// Esto es para poder agregar plataformas a la base de datos

router.get("/plataformas", async (req, res) => {
  const plataformasBD = await mostrarPlataformas();
  res.render("plataformas", { plataformasBD }); // Vista nueva
});

router.post("/plataformas", async (req, res) => {
  await nuevaPlataforma(req.body);
  res.redirect("/plataformas");
});


export default router;