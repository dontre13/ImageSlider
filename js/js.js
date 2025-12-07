///////////////////////////Image Slider

let next = document.querySelector('.next');
let prev = document.querySelector('.prev');

next.addEventListener('click', function(){
    let items = document.querySelectorAll('.item');
    document.querySelector('.slide').appendChild(items[0])
})

prev.addEventListener('click', function(){
    let items = document.querySelectorAll('.item');
    document.querySelector('.slide').prepend(items[items.length - 1])
})
///////////////////////////









///////////////////////////Modal popup

const modal = document.getElementById('myModal');
const modalImg= document.getElementById('modalImage');
const captionText = document.getElementById('caption');
const closeBtn = document.getElementsByClassName('close')[0]
const buttons = document.querySelectorAll('.see-more');
const items = Array.from(document.querySelectorAll('.item'));
let currentIndex = 0; 


//Activates modal on button click
buttons.forEach(button =>{
    button.addEventListener('click', function(){
        const imgSrc = this.getAttribute('data-img');
        const caption = this.getAttribute('data-caption');

        modal.style.display = 'block';
        modalImg.src = imgSrc;
        captionText.innerHTML = caption;
    })
})


//goes to the previous or next image while the modal is up
function openModal(index) {
    const item = items[index];
    const button = item.querySelector('.see-more');
    modal.style.display = 'block';
    modalImg.src = button.getAttribute('data-img');
    captionText.innerHTML = button.getAttribute('data-caption');
    currentIndex = index;
}



//closes if X is clicked
closeBtn.onclick = function(){
    modal.style.display = 'none';
}

//closes if anything
modal.onclick = function(event){
    if(event.target === modal){
        modal.style.display = 'none'
    }
}




// Modal next/prev
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');

modalPrev.addEventListener('click', function() {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    openModal(currentIndex);
});

modalNext.addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % items.length;
    openModal(currentIndex);
});
/////////////////////////////////////////////////////