class Animal {
    constructor(nome) {
        if (new.target === Animal) {
            throw new Error("Animal é abstrata e não pode ser instanciada diretamente.");
        }
        this.nome = nome;
    }

    falar() {
        throw new Error("Método abstrato: implemente 'falar()' na classe filha.");
    }
}

class Cachorro extends Animal {
    falar() {
        return `${this.nome} diz: Au au!`;
    }
}
//a
class Gato extends Animal {
    falar() {
        return `${this.nome} diz: Miau!`;
    }
}

class Passaro extends Animal {
    falar() {
        return `${this.nome} diz: Piu piu!`;
    }
}

const dog = new Cachorro("Rex");
const cat = new Gato("Mimi");
const bird = new Passaro("PiuPiu");

console.log(dog.falar());
console.log(cat.falar());
console.log(bird.falar());