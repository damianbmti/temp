import mongoose from "mongoose";

async function conectarBD() {
  try {
    const conexion = await mongoose.connect(
      "mongodb+srv://damianbmti24_db_user:neonmixtape@bmcluster2.y35duvn.mongodb.net/?retryWrites=true&w=majority&appName=Backend"
    );
    console.log("✅ Conexión establecida con Mongo Atlas");
  } catch (err) {
    console.log("❌ Error: " + err);
  }
}

export default conectarBD;
