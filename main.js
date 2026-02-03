const input  = document.querySelector('.input')
const button = document.querySelector('.btn')
const gameTime = document.querySelector('.time')
const gameBox  = document.querySelector('.game__box')

let score = 0
let time  = 0
let interval = 0

button.addEventListener('click', () => {
    if(input.value > 4) {
        time = input.value
        input.value = ''
        gameBox.innerHTML = ''
        score = 0
        startGame()
    } else {
        alert('Для старта игры введите минимум 5 секунд')
    }
})

gameBox.addEventListener('click', (event) => {
    if(event.target.classList.contains('figure')) {
        score++
        event.target.remove()
        createFigure()
    }
})

function startGame() {
    button.disabled = true
    gameTime.innerHTML = time
    interval = setInterval(decreaseTime, 1000)
    createFigure()
}

function decreaseTime() {
    if(time === 1) {
        gameTime.innerHTML = 0
        endGame()
    } else {
        gameTime.innerHTML = --time
    }
}

function endGame() {
    button.disabled = false
    gameBox.innerHTML = `<h2 class="result">Вы набрали ${score}</h2>`
    clearInterval(interval)
}

function createFigure() {
    let figure = document.createElement('div')
    figure.classList.add('figure')

    let shapes = ['circle', 'square', 'triangle']
    let shape = shapes[random(0, shapes.length - 1)]
    figure.classList.add(shape)

    let size = random(20, 100)
    let color = randomColor()

    if (shape === 'triangle') {
        figure.style.width = '0'
        figure.style.height = '0'
        figure.style.borderLeft = size / 2 + 'px solid transparent'
        figure.style.borderRight = size / 2 + 'px solid transparent'
        figure.style.borderBottom = size + 'px solid ' + color
    } else {
        figure.style.width = size + 'px'
        figure.style.height = size + 'px'
        figure.style.background = color
    }

    let params = gameBox.getBoundingClientRect()
    let left = random(0, params.width - size)
    let top  = random(0, params.height - size)

    figure.style.left = left + 'px'
    figure.style.top  = top + 'px'

    gameBox.append(figure)
}

function randomColor() {
    return `rgb(${random(0,255)}, ${random(0,255)}, ${random(0,255)})`
}

function random(min, max) {
    return Math.floor(Math.random() * (max + 1 - min) + min)
}

