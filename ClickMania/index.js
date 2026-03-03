let count = 0
let click = document.getElementById("click")
let exit = document.getElementById("exit")
let result = document.getElementById("result")

click.addEventListener("click", function () {
    count++

    click.textContent = count
    let randomEasy = Math.floor(Math.random() * 100)
    let randomNormal = Math.floor(Math.random() * 1000)
    let randomHard = Math.floor(Math.random() * 10000)
    let randomInsane = Math.floor(Math.random() * 100000)
    let randomDemon = Math.floor(Math.random() * 1000000)
    if (randomDemon === 235353) {
        click.style.display = "none"
        result.textContent = "Ты выйграл НФТ"
        exit.style.display = "flex"
        exit.addEventListener("click", function () {
            click.style.display = "flex"
            result.textContent = ""
            exit.style.display = "none"
        })
    }
    if (randomInsane === 12342) {
        click.style.display = "none"
        result.textContent = "Ты выйграл 2 литра кокаколы"
        exit.style.display = "flex"
        exit.addEventListener("click", function () {
            click.style.display = "flex"
            result.textContent = ""
            exit.style.display = "none"
        })
    }
    if (randomHard === 6876) {
        click.style.display = "none"
        result.textContent = "Ты выйграл батончик ZEBRA"
        exit.style.display = "flex"
        exit.addEventListener("click", function () {
            click.style.display = "flex"
            result.textContent = ""
            exit.style.display = "none"
        })
    }
    if (randomNormal === 864) {
        click.style.display = "none"
        result.textContent = "Ты выйграл мини милки вей"
        exit.style.display = "flex"
        exit.addEventListener("click", function () {
            click.style.display = "flex"
            result.textContent = ""
            exit.style.display = "none"
        })
    }
    if (randomEasy === 67) {
        click.style.display = "none"
        result.textContent = "Ты выйграл 0.1 СОМ"
        exit.style.display = "flex"
        exit.addEventListener("click", function () {
            click.style.display = "flex"
            result.textContent = ""
            exit.style.display = "none"
        })
    }
    console.log(randomEasy)
    console.log(randomNormal)
    console.log(randomHard)
    console.log(randomInsane)
    console.log(randomDemon)
})