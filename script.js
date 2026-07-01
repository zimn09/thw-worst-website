let video = document.getElementById("vid");
let btn = document.getElementById("stop");
let gu = document.getElementById("giveup");
let ml;
let mt;

   let count = 0;
   let true_btn;
let pause=false;
let pressed = false;
window.alert("pusť video");
video.addEventListener("pause", function(){
   if(pause==false){
    video.play();}
    else{
      video.pause();
    }
})

btn.addEventListener("mouseenter", function() {
   if(pressed==false){
   ml=Math.floor(Math.random() * 100);
   mt=Math.floor(Math.random() * 20);
   btn.style.marginLeft=ml+"rem";
   btn.style.marginTop=mt+"rem"; 
   gu.style.width="5rem";
   gu.style.height="5rem";
   gu.style.fontSize="100%"
   console.log("funkce provedena");}
})
function create_element(x){
   x= document.createElement("button");
   x.textContent="pause";
   x.class="fake-pause";
   x.style.width = '12rem';
   x.style.height = '7rem';
   x.style.fontSize = '200%';
   x.style.transition="0.5s";
   x.style.marginLeft=Math.floor(Math.random() * 100)+"rem"
   x.style.marginTop=Math.floor(Math.random() * 20)+"rem"
   x.style.position="absolute";
   document.getElementById("pausespace").append(x);
   return x;
}
gu.addEventListener("click", function(){
   if(pressed==false){
   pressed=true;
    window.alert("dám ti ještě jednu šanci");
    let btn1 = create_element();
let btn2 = create_element();
let btn3 = create_element();
let btn4 = create_element();
let btn5 = create_element();
let btn6 = create_element();

   true_btn = document.createElement("button");
   true_btn.textContent="pause";
   true_btn.class="true-pause";
   true_btn.style.width = '12rem';
   true_btn.style.height = '7rem';
   true_btn.style.fontSize = '200%';
   true_btn.style.marginLeft=Math.floor(Math.random() * 100)+"rem"
   true_btn.style.marginTop=Math.floor(Math.random() * 20)+"rem"
   true_btn.style.position="absolute";
   true_btn.style.backgroundColor="green";
   document.getElementById("pausespace").append(true_btn);
   true_btn.style.transition="0.5s"
   btn.style.transition="0.5s"
   
true_btn.addEventListener("click",function(){
   if(count>=5){
   window.alert("uhodl jsi správně můžeš stopnout video");
   pause=true;
   video.pause();
   [btn, btn1, btn2, btn3, btn4, btn5, btn6].forEach(el => el.remove());
   btn.remove}
})
btn.addEventListener("click",function(){
   if(count>=5){
   window.alert("uhodl si špatně video už nestopneš");
   [btn, btn1, btn2, btn3, btn4, btn5, btn6,true_btn].forEach(el => el.remove());
   btn.remove}
})
btn1.addEventListener("click",function(){
   if(count>=5){
   window.alert("uhodl si špatně video už nestopneš");
   [btn, btn1, btn2, btn3, btn4, btn5, btn6,true_btn].forEach(el => el.remove());
   btn.remove}
})

btn2.addEventListener("click",function(){
   if(count>=5){
   window.alert("uhodl si špatně video už nestopneš");
   [btn, btn1, btn2, btn3, btn4, btn5, btn6,true_btn].forEach(el => el.remove());
   btn.remove}
})

btn3.addEventListener("click",function(){
   if(count>=5){
   window.alert("uhodl si špatně video už nestopneš");
   [btn, btn1, btn2, btn3, btn4, btn5, btn6,true_btn].forEach(el => el.remove());
   btn.remove}
})

btn4.addEventListener("click",function(){
   if(count>=5){
   window.alert("uhodl si špatně video už nestopneš");
   [btn, btn1, btn2, btn3, btn4, btn5, btn6,true_btn].forEach(el => el.remove());
   btn.remove}
})

btn5.addEventListener("click",function(){
   if(count>=5){
   window.alert("uhodl si špatně video už nestopneš");
   [btn, btn1, btn2, btn3, btn4, btn5, btn6,true_btn].forEach(el => el.remove());
   btn.remove}
})

btn6.addEventListener("click",function(){
   if(count>=5){
   window.alert("uhodl si špatně video už nestopneš");
   [btn, btn1, btn2, btn3, btn4, btn5, btn6,true_btn].forEach(el => el.remove());
   btn.remove}
})

   setTimeout(function(){true_btn.style.backgroundColor="white";
                         true_btn.style.border="1px solid grey"
                        const interval = setInterval(() => {
                           btn.style.marginLeft = Math.floor(Math.random() * 100) + "rem";
        btn.style.marginTop = Math.floor(Math.random() * 20) + "rem";

        btn1.style.marginLeft = Math.floor(Math.random() * 100) + "rem";
        btn1.style.marginTop = Math.floor(Math.random() * 20) + "rem";

        btn2.style.marginLeft = Math.floor(Math.random() * 100) + "rem";
        btn2.style.marginTop = Math.floor(Math.random() * 20) + "rem";

        btn3.style.marginLeft = Math.floor(Math.random() * 100) + "rem";
        btn3.style.marginTop = Math.floor(Math.random() * 20) + "rem";

        btn4.style.marginLeft = Math.floor(Math.random() * 100) + "rem";
        btn4.style.marginTop = Math.floor(Math.random() * 20) + "rem";

        btn5.style.marginLeft = Math.floor(Math.random() * 100) + "rem";
        btn5.style.marginTop = Math.floor(Math.random() * 20) + "rem";

        btn6.style.marginLeft = Math.floor(Math.random() * 100) + "rem";
        btn6.style.marginTop = Math.floor(Math.random() * 20) + "rem";

        true_btn.style.marginLeft = Math.floor(Math.random() * 100) + "rem";
        true_btn.style.marginTop = Math.floor(Math.random() * 20) + "rem";

        count++;

        if (count >= 5) {
            clearInterval(interval);
        }
    }, 500);
   }, 1000);   

   
   console.log("funkce provedena");}
})