import mongoose from "mongoose";

const videojuegoSchema = new mongoose.Schema({
	titulo: {
		type: String,
		required: true,
		trim: true,
		unique: false
	},
	ano: {
		type: Number,
		required: true, // Cambiado de 'false' a 'true'
		trim: true,
		unique: false
	},
	genero: { // Campo nuevo
		type: String,
		required: false,
		trim: true,
		unique: false
	},
	// ---- Esta es la relación del 10% ----
	plataforma: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "Plataforma", // Le dice a Mongoose que apunte al modelo "Plataforma"
		required: true
	}
});

export default mongoose.model("Videojuego", videojuegoSchema);