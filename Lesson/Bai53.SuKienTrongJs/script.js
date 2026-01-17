function GetValue1(){
    console.log(this.title);
}

function GetValue2(){
    console.log(this.value);
}
// Cach 2 Dom Event
// var button = document.querySelector("#btn-GetTitle");
// button.onclick = GetValue1;

// var StudentName = document.querySelector("#txt-StudentName");
// StudentName.oninput = GetValue2;

// var ClassName = document.querySelector("#txt-Class");
// ClassName.onchange = GetValue2;


// Cách 3 evenlistener
var button = document.querySelector("#btn-GetTitle");
button.addEventListener("click", GetValue1)

var StudentName = document.querySelector("#txt-StudentName");
StudentName.addEventListener("input", GetValue2)

var ClassName = document.querySelector("#txt-Class");
ClassName.addEventListener("change", GetValue2)