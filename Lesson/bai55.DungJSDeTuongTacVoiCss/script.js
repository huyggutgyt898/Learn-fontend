var element = document.querySelector('#div-1');
var style = element.style;
console.log(style);

// Cách 1 gọi trực tiếp thuộc tính
style.width = '400px';
style.height = '300px';
style.backgroundColor = 'blue';

// Cách 2 sử dụng Object
Object.assign(style, {
    width: '400px',
    height: '300px',
    backgroundColor: 'pink'
})