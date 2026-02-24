let body = document.body;
let audio = new Audio();

body.addEventListener('keydown', function (dets) {
    if (dets.repeat) return;
    let key = dets.key.toLowerCase();
    let pressedKey = document.querySelector(`[data-key="${key}"]`);
    if (key === 'a' || key === 'h') {
        audio.src = './audios/a.mp3';
        audio.currentTime = 0;
        audio.play();
    } 
    if (key === 'b' || key === 'i') {
        audio.src = './audios/b.mp3';
        audio.currentTime = 0;
        audio.play();
    }
    if (key === 'c' || key === 'j') {  
        audio.src = './audios/c.mp3';
        audio.currentTime = 0;
        audio.play();
    }
    if (key === 'd' || key === 'k') {
        audio.src = './audios/d.mp3';
        audio.currentTime = 0;
        audio.play();
    } 
    if (key === 'e' || key === 'l') {
        audio.src = './audios/e.mp3';
        audio.currentTime = 0;
        audio.play();
    }
    if (key === 'f' || key === 'm') {  
        audio.src = './audios/f.mp3';
        audio.currentTime = 0;
        audio.play();
    }
    if (key === 'g' || key === 'n') {
        audio.src = './audios/g.mp3';
        audio.currentTime = 0;
        audio.play();
    } 
       if (key === '1') {
        audio.src = './audios/1.mp3';
        audio.currentTime = 0;
        audio.play();
    } 
    if (key === '2') {
        audio.src = './audios/2.mp3';
        audio.currentTime = 0;
        audio.play();
    }
    if (key === '3') {
        audio.src = './audios/3.mp3';
        audio.currentTime = 0;
        audio.play();
    }
    if (key === '4') {
        audio.src = './audios/4.mp3';
        audio.currentTime = 0;
        audio.play();
    } 
    if (key === '5') {
        audio.src = './audios/5.mp3';
        audio.currentTime = 0;
        audio.play();
    }
    if (key === '6') {  
        audio.src = './audios/6.mp3';
        audio.currentTime = 0;
        audio.play();
    }
    if (key === '7') {
        audio.src = './audios/7.mp3';
        audio.currentTime = 0;
        audio.play();
    } 
      if (key === '8') {
        audio.src = './audios/8.mp3';
        audio.currentTime = 0;
        audio.play();
    }
    if (key === '9') {  
        audio.src = './audios/9.mp3';
        audio.currentTime = 0;
        audio.play();
    }
    if (key === '.') {
        audio.src = './audios/dot.mp3';
        audio.currentTime = 0;
        audio.play();
    } 
    if (pressedKey) {
    pressedKey.classList.add('active');

    setTimeout(function () {
        pressedKey.classList.remove('active');
    }, 150);
}
});