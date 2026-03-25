function verificar(){
    const idade = document.getElementById("idade").value
    const tempo = document.getElementById("tempo").value

    if(idade >= 65 || tempo >= 30) {
        document.getElementById("resultado").innerText = "Você pode se aposentar"
    } else {
        document.getElementById("resultado").innerText = "Você ainda não pode se aposentar. Faz o L"

    }
}
