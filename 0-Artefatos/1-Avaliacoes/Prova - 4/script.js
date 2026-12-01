class CaixaDagua {
    #litros = 0;

    constructor(capacidade){
        this.capacidade = capacidade;
    }

    get litros(){
        return this.#litros;
    }

    set litros(valor){
        if (valor > this.capacidade){
            console.log(`Valor inválido: ${valor}\nA caixa guarda no máximo ${this.capacidade} litros`);
        } else if(valor < 0){
            console.log(`Valor inválido: ${valor}\nO número deve ser maior que 0`);
        } else {
            this.#litros = valor;
            console.log(`Caixa com ${this.#litros} litros`);
        }
    }

    get nivel(){
        return `${(this.#litros/this.capacidade*100).toFixed(0)}% da capacidade`;
    }

    consumir(valor){
        this.litros = this.litros - valor;
    }
}

const cx1 = new CaixaDagua(1000);

cx1.litros = 800;
console.log(cx1.nivel);
cx1.consumir(900);
console.log(cx1.nivel);
cx1.litros = 1500
cx1.consumir(900);
