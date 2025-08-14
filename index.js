let arr = ["Les", "Plus", "puissants", "des", "différents", "verses"]
let message = document.getElementById("phr")
let bouton = document.getElementById("but")
let add = document.getElementById("the_main")
let string = ""

bouton.addEventListener("click", function (event) {
    event.preventDefault()
    if (message.value !== "") {
        string = message.value
        string = change(string)
        console.log(string)
    }
    add.innerHTML += `
        <h1>${string}</h1>
    `
})

function change (string) {
    let arr = string.split(" ")
    let n_string = ""
    let x = 0
    while (x < arr.length) {
        if (arr[x] === "les" || arr[x] === "des") {
            n_string = n_string + "e229"
        } else {
            n_string = n_string + arr[x]
        }
        n_string = n_string + " "
        x++
    }
    return n_string
}