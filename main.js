window.addEventListener('load', () => {
    let layout = document.querySelector('.layout');
    let btnUp = document.querySelector('.btns__up');
    let btnDown = document.querySelector('.btns__down');
    let sliderLeft = document.querySelector('.layout__left');
    let sliderRight = document.querySelector('.layout__right');

    let imgIndex = 0;
    let imgLength = document.querySelectorAll('.left__bg').length;

    sliderRight.style.top = `-${(imgLength - 1) * 100}vh`;

    // Mover los elementos
    let actions = (action) => {
        if(action == 'up'){
            imgIndex++;

            if(imgIndex > imgLength -1) {
                imgIndex = 0;
            }
        }else if(action == 'down'){
            imgIndex--;

            if(imgIndex < 0) {
                imgIndex = imgLength -1;
            }
        }

        let windowHeight = layout.clientHeight;

        sliderLeft.style.transform = `translateY(-${imgIndex * windowHeight}px)`;

        sliderRight.style.transform = `translateY(${imgIndex * windowHeight}px)`;
        
    }


    btnUp.addEventListener('click', () => {
            actions('up');
    });

    btnDown.addEventListener('click', () => {
        actions('down');
    });
});