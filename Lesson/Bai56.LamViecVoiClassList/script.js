function WrodWithClassList(){
    var div = document.querySelector('#div-1');
    console.log(div.classList);
    div.classList.add('para')
    div.classList.remove('cover1')
    div.classList.toggle('para')
    console.log(div.classList.contains('para'))
}