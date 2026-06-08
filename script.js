let prevButton = document.getElementById('prev')
let nextButton = document.getElementById('next')
let container = document.querySelector('.container')
let items = container.querySelectorAll('.list .item')
let indicator = document.querySelector('.indicadores')
let dots = indicator.querySelectorAll('ul li')


let ativo = 0
let firstPosition = 0
let lastPosition = items.length - 1

/*Tamanho dele menos um
se o tamanho for de 3 itens, vai ser 3 itens menos 1, que dá 2, o último item*/


nextButton.onclick = () => {
      let itemOld = container.querySelector('.list .item.ativo')
      itemOld.classList.remove('ativo')

      /*IF*/
      ativo = ativo + 1 > lastPosition ? 0 : ativo + 1
      items[ativo].classList.add('ativo')

      let dotsOld = indicator.querySelector('ul li.ativo')
      dotsOld.classList.remove('ativo')
      dots[ativo].classList.add('ativo')

      indicator.querySelector('.números').innerHTML = '0' + (ativo + 1)
}

prevButton.onclick = () => {
      let itemOld = container.querySelector('.list .item.ativo')
      itemOld.classList.remove('ativo')

      /*IF*/
      ativo = ativo - 1 < firstPosition ? lastPosition : ativo - 1
      items[ativo].classList.add('ativo')

      let dotsOld = indicator.querySelector('ul li.ativo')
      dotsOld.classList.remove('ativo')
      dots[ativo].classList.add('ativo')

      indicator.querySelector('.números').innerHTML = '0' + (ativo + 1)
}



/*
tobey_button.onclick = e =>{
    if(!secao.classList.contains('show1')){
        secao.classList.add('show1');
    }else{
        secao.classList.remove('show1');
    }
}

andrew_button.onclick = e =>{
    if(!secao.classList.contains('show2')){
        secao.classList.add('show2');
    }else{
        secao.classList.remove('show2');
    }
}

tom_button.onclick = e =>{
    if(!secao.classList.contains('show3')){
        secao.classList.add('show3');
    }else{
        secao.classList.remove('show3');
    }
}

hardy_button.onclick = e =>{
    if(!secao.classList.contains('show4')){
        secao.classList.add('show4');
    }else{
        secao.classList.remove('show4');
    }
}
*/