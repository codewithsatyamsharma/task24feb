let container = document.querySelector(".piyanokeys");

container.addEventListener('click', (e) => {
    const keyElement = e.target;
    const noteClicked = keyElement.dataset.note;


    if (!noteClicked) return;

   
    const audio = new Audio(`piano-mp3/${noteClicked}.mp3`); 
    
    audio.play();
    keyElement.classList.add('active');

    setTimeout(() => {
        keyElement.classList.remove('active');
    }, 150);
});