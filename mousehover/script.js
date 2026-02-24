



var body = document.body 
var cursor = document.querySelector('.courser')
var boxes = document.querySelectorAll('.box');


window.addEventListener('mousemove',function (dets) {
   cursor.style.left =  dets.clientX+'px'
   cursor.style.top =  dets.clientY+'px'
})
  


boxes.forEach(function(box){

box.addEventListener('mouseenter',function(){
  cursor.classList.add('active')
  console.log('enter')
})

box.addEventListener('mouseleave',function(){
  cursor.classList.remove('active')
  console.log('enter')
})
})
