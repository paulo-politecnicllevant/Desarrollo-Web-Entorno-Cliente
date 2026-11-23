function initSquare(){
    const square = document.createElement("div")
    square.id="quadrat"
    document.querySelector("#app").appendChild(square)
}

function paintSquare(square){
    console.log(square)

    document.querySelector("#quadrat").style.width = square.ample + 'px'
    document.querySelector("#quadrat").style.height = square.alt + 'px'
    document.querySelector("#quadrat").style.backgroundColor = square.color
}

function paintBackground(background){
    document.querySelector("#app").style.backgroundColor = background.color
}

function buttonColor(quadrat, fons){
    const button = document.createElement("button")
    button.innerHTML = "Colorízame"
    button.addEventListener("click", function(){
        getColors().then(function(resposta){
            console.log('Resposta:', resposta)
            updateSquare(quadrat, '#'+resposta.color, resposta.width, resposta.height)
            paintSquare(quadrat)

            updateBackground(fons, '#'+resposta.background)
            paintBackground(fons)
        })
    })

    document.getElementById("app").appendChild(button)
}