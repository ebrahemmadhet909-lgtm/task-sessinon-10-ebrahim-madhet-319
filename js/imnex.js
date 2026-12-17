
// اول طريقة

document.querySelectorAll(".button").forEach(function(item) {
    item.onclick = function(){
        document.querySelector(".demo").style.color = item.innerHTML;
    }
 } )
// ===========================================================================
// تاني طريقة

var colors = ["red" , "green" , "blue"];

document.querySelectorAll(".ebrahim").forEach(function (item) {
    item.onclick = function () {
        document.querySelector(".bot").style.color = item.dataset.color ;
        document.querySelector(".bot").style.textAlign = item.dataset.alingn ;

    };
}

);