const title = document.querySelector('#title');
const message = document.querySelector('.message');
const para= document.querySelector('#para');

title.textContent= 'Hello World';

const box =document.getElementById('myBox');
box.innerHTML= ("<h1>Welcome to my website</h1>");
const button=document.getElementById('myButton');
button.addEventListener('click', function() {
    alert('Button clicked!');
    para.textContent = 'You clicked the button!';
    message.style.color = 'blue';

});
const highlight=document.getElementById('highlight');
highlight.classList.add('highlight');
let count=100;
const increase= document.getElementById('increase');
increase.addEventListener('click', function() {
    count++;
    document.getElementById('count1').textContent = count;
    document.getElementById('count2').textContent = count;
    document.getElementById('count3').textContent = count;
    document.getElementById('count4').textContent = count;
    document.getElementById('count5').textContent = count;  
})