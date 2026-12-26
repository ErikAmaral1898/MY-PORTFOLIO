
function enviarWhats(event) {
    event.preventDefault()

    const nome = document.getElementById('nome').value;
    const mensagem = document.getElementById('mensagem').value;
    const telefone = '5541984660891'

    const text = `olá! Me chamo ${nome}, ${mensagem}`
    const msgFormatada = encodeURIComponent(text)

    const url = `https://wa.me/${telefone}?text=${msgFormatada}`

    window.open(url, '_blank')

}