
let tela = document.querySelector('canvas')
let pincel = tela.getContext('2d')

function desenhaFundo(){
    pincel.fillStyle = 'black'
    pincel.fillRect(0,0,600,400)
}

//definindo posicoes para a bolinha
let posicaoX = 300
let posicaoY = 200

//definindo a velocidade da bolinha
let dx = 2
let dy = 2

function bolinha(){
    //fazendo a bolinha
    pincel.fillStyle = 'white'
    pincel.beginPath()
    pincel.arc(posicaoX, posicaoY, 10, 0, 2*Math.PI) // coloca a posição x e y para variar
    pincel.fill()


    //calcula o movimento para 45 graus
    posicaoX = posicaoX + dx
    posicaoY = posicaoY + dy

    if (posicaoY + 10 > 400 || posicaoY - 10 < 0){
        dy = -dy
    }

    //minha raquete
    if(posicaoX - 10 < 9 && posicaoY > yMinhaRaquete && posicaoY < yMinhaRaquete + 70){
        dx = -dx
    }

    //raquete do adversario
    if(posicaoX + 10 > 593 && posicaoY > yRaqueteAdversario && posicaoY < yRaqueteAdversario + 70){
        dx = -dx
    }
}

let yMinhaRaquete = 175
let meusPontos = 0
let pontosAdversario = 0

function minhaRaquete(){
    pincel.fillStyle = 'yellow'
    pincel.beginPath()
    pincel.fillRect(2,yMinhaRaquete,7,70) // torna o eixo y variavel


    //definindo limites
    if (yMinhaRaquete<0){
        yMinhaRaquete = 0
    }else if(yMinhaRaquete>=400){
        yMinhaRaquete=400
    }
}

//logica para clique nas setas
document.addEventListener('keydown', function(event){ // o comando "keydown" verifica a tecla clicada
//seta para cima
    if(event.key === 'ArrowUp'){ //seta para cima
        yMinhaRaquete -= 10
    }
    //seta para baixo
    if(event.key === 'ArrowDown'){ //seta para baixo
        yMinhaRaquete += 10
    }
    

    //limites
    if(yMinhaRaquete < 0){
        yMinhaRaquete = 0
    }
    if(yMinhaRaquete >= 328){
        yMinhaRaquete = 328
    }
})

let yRaqueteAdversario // iniciando uma variavel sem atribuir valor

function raqueteAdversario(){
    // atualiza posição para seguir a bolinha
    yRaqueteAdversario = posicaoY - 60

    // limites
    if (yRaqueteAdversario < 0){
        yRaqueteAdversario = 0
    } else if (yRaqueteAdversario >= 328){
        yRaqueteAdversario = 328
    }

    pincel.fillStyle = 'orange'
    pincel.beginPath()
    pincel.fillRect(593,yRaqueteAdversario,7,70)

}


function calculaPontos(){
    if(posicaoX < 9){
        pontosAdversario++
        dx = -dx
    } 
    
    if(posicaoX > 593){
        meusPontos++
        dx = -dx
    }

    document.getElementById('meusPontos').innerText = meusPontos
    document.getElementById('pontosAdversario').innerText = pontosAdversario
}


function desenhaJogo(){
    desenhaFundo()
    minhaRaquete()
    bolinha()
    raqueteAdversario()
    calculaPontos()
}

setInterval(desenhaJogo,10) // chama a função 