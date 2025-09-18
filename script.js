let element = document.getElementById('meios-de-contatos')
let txt = document.getElementById('texto')
let button = document.getElementById('remover')
let LinkDin = document.getElementById('link--li')
let gitHub = document.getElementById('link--git')

element.style.display = 'none'
button.style.display = 'none'

function tipos(el)
{
    let elemento = document.getElementById('geral');
    elemento.style.opacity = 0.04;
    button.style.display = 'block'
    txt.style.display = 'none'

    

    document.getElementById(el).style.display = 'block';
}

function tirar(el)
{

    let elemento = document.getElementById('geral');
    elemento.style.opacity = 1.0;
    button.style.display = 'none'
    txt.style.display = 'block'

    document.getElementById(el).style.display = 'none';

    
}