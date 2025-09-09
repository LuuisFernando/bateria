document.body.addEventListener('keyup',(event) =>{
  playSound(event.code.toLocaleLowerCase())
})

document.querySelector('.composer button').addEventListener('click', () =>{
    let song = document.querySelector('#input').value

    if(song !== '') {
        let songArray = song.split('')
        playComposition(songArray)
    }
})

function playSound(sound) {
    let audioElement =  document.querySelector(`#s_${sound}`)
    let keyElement = document.querySelector(`div[data-key="${sound}"]`)

    if(audioElement) {
        audioElement.currentTime = 0 // ESTAMOS TIRANDO O DELAY DO SOM MAIS LONGO
        audioElement.play()
    }

    if(keyElement) { //ativando para identificar a tecla pressionas
        keyElement.classList.add('active')
    }

     setTimeout(() => {
    keyElement.classList.remove('active')
}, 300)

}

function playComposition(songArray){
    let waint = 0


    for(let songItem of songArray) {
        setTimeout(() => {
             playSound(`key${songItem}`)
        }, waint);
      
        waint += 250
    }
}
