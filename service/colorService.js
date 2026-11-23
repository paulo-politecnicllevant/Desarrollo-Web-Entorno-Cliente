function getColors(){
    return fetch("https://theteacher.codiblau.com/public/exercicis/other/color?min=200&max=400")
        .then(function(resposta){
            return resposta.json()
        })
}

function updateSquare(square, color, width, height){
    square.color = color
    square.ample = width
    square.alt = height
}

function updateBackground(background, color){
    background.color = color
}