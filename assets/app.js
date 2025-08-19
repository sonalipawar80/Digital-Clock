

let hr = document.getElementById("hr");
let min = document.getElementById("min");
let sec = document.getElementById("sec");



setInterval(() => {
    
let time = new Date();
console.log(time);

    hr.innerHTML = (time.getHours()<10?"0":"")+time.getHours();
    min.innerHTML = (time.getMinutes()<10?"0":"")+time.getMinutes();
    sec.innerHTML = (time.getSeconds()<10?"0":"")+time.getSeconds();
},1000)

