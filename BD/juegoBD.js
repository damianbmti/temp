import Videojuego from "../models/modelVideojuego.js";
import Plataforma from "../models/modelPlataforma.js"; // Importamos el segundo modelo

// --- Funciones CRUD para Videojuegos (Tu lógica principal) ---
// (Equivalente a tu 'nuevoContacto')
export async function nuevoJuego({titulo, ano, genero, plataforma}) {
  const videojuego = new Videojuego({ titulo, ano, genero, plataforma });
  console.log("------------");
  console.log(videojuego); // Dejamos tu console.log
  console.log("------------");

  try {
    const respuestaMongo = await videojuego.save();
    return respuestaMongo;
  } catch (error) {
    console.error("❌ Error al guardar videojuego:", error);
    throw error;
  }
}

// (Equivalente a tu 'mostrarContactos')
export async function mostrarJuegos(){
  // Usamos .populate('plataforma') para traer los datos de la plataforma relacionada
  const juegosBD = await Videojuego.find().populate('plataforma');
  return juegosBD;
}

// (Equivalente a tu 'buscarPorId')
export async function buscarJuegoPorId(id){
  const juegoBD = await Videojuego.findById(id).populate('plataforma');
  return juegoBD;
}

// (Equivalente a tu 'editarContacto')
export async function editarJuego({id, titulo, ano, genero, plataforma}){
  const respuestaMongo = await Videojuego.findByIdAndUpdate(id,{titulo, ano, genero, plataforma});
  return respuestaMongo;
}

// (Equivalente a tu 'borrarContacto')
export async function borrarJuego(id){
  const respuestaMongo = await Videojuego.findByIdAndDelete(id);
  return respuestaMongo;
}

// (Equivalente a tu 'buscarContacto')
export async function buscarJuego(titulo){
  // Buscamos por 'titulo' en lugar de 'nombre' y usamos RegExp para búsqueda parcial
  const juegosBD = await Videojuego.find({ titulo: new RegExp(titulo, 'i') }).populate('plataforma');
  return juegosBD;
}


// --- Funciones para Plataformas (La segunda colección) ---
// Las ponemos aquí para mantener tu estilo de un solo archivo BD

export async function nuevaPlataforma({nombre}) {
  const plataforma = new Plataforma({ nombre });
  try {
    const respuestaMongo = await plataforma.save();
    return respuestaMongo;
  } catch (error) {
    console.error("❌ Error al guardar plataforma:", error);
    throw error;
  }
}

export async function mostrarPlataformas(){
  const plataformasBD = await Plataforma.find();
  return plataformasBD;
}