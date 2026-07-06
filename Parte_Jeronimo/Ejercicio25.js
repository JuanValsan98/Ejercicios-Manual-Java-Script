const libro = {
  id: 1,
  titulo: "El Quijote",
  autor: "Cervantes",
  disponible: true,
  prestamos: 0,

  prestar() {
    if (!this.disponible) {
      console.log("El libro no está disponible.");
      return;
    }
    this.disponible = false;
    this.prestamos++;
    console.log(`Libro "${this.titulo}" prestado.`);
  },

  devolver() {
    this.disponible = true;
    console.log(`Libro "${this.titulo}" devuelto.`);
  },

  obtenerResumen() {
    return `${this.titulo} - Disponible: ${this.disponible} - Préstamos: ${this.prestamos}`;
  }
};

libro["ubicacion"] = "Estante A3"; // notación de corchetes

libro.prestar();
libro.prestar(); // debe rechazarse (ya prestado)
libro.devolver();
console.log(libro.obtenerResumen());