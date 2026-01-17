var i = 1;
var html = '';
while(i < 10){
    html += `<p>${i}</p>`;
    console.log(i);
    i++;
}

document.getElementById('content').innerHTML = html;

var j = 5;
debugger;
do{
    console.log(j);
    j++;
} while(j < 5);