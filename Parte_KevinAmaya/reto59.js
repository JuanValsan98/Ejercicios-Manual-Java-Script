const libro = {

    id: 1,
    titulo: "JavaScript Moderno",
    autor: "Kevin",

    disponible: true,

    prestamos: 0,

    categoria: "Programación",

    prestar() {

        if (!this.disponible) {
            return "El libro ya está prestado.";
        }

        this.disponible = false;
        this.prestamos++;

        return "Préstamo realizado.";
    },

    devolver() {

        this.disponible = true;

        return "Libro devuelto.";
    },

    obtenerResumen() {

        return `
Título: ${this.titulo}
Autor: ${this.autor}
Disponible: ${this.disponible}
Préstamos: ${this.prestamos}
`;
    }

};

console.log(libro.prestar());
console.log(libro.prestar());
console.log(libro.devolver());
console.log(libro.obtenerResumen());