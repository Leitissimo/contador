let p = document.getElementById('text')

let n = 0

p.textContent = n

function somar() {
    n++
    p.textContent = n
}

function subtrair() {
    n--
    p.textContent = n
}

function reset() {
    n = 0
    p.textContent = n
}