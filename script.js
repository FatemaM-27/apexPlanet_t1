
document.getElementById('btn-ny').addEventListener('click', function() {
    alert('Please Sign up/ Log in to explore !');
});

document.getElementById('btn-ky').addEventListener('click', function(){
    alert('Please Sign up/ Log in to explore !');
});

document.getElementById('btn-bali').addEventListener('click' , function(){
    alert('Please Sign up/ Log in to explore !');;
});


// instead of using separate id's for each button, you can use a class 
// const exploreButtons = document.querySelectorAll('explore-btn');

// exploreButtons.forEach(button =>{
//     button.addEventListener('click', ()=> {
//         const message = button.getAttribute('data-msg');
//         alert(message);
//     })
// })