// Lấy theo phần từ tag name (p, div, h1,...)
var pElement = document.getElementsByTagName('p');
// console.log(pElement[3]);

// Lấy theo tên class
var paraElement = document.getElementsByClassName('para');
console.log(paraElement);

// lấy theo id hoặc class đầu tiên của mảng
var paraElement1 = document.querySelector('.para');
console.log(paraElement1);

// Lấy toàn bộ phần tử theo class hoặc id
var paraElement2 = document.querySelectorAll('.para');
//console.log(paraElement2);

var pInDiv = document.querySelectorAll('#div-1 p');
//console.log(pInDiv);

var selectedLi = document.querySelector('.nav li:nth-child(2)');
console.log(selectedLi);