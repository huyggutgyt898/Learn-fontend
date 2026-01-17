// var btn = document.querySelector('#btn-who')
// btn.addEventListener('click', function() {
//     console.log(this.title)
//     this.title = 'Đây là từ viết tắt của tổ chức y tế thế giới!'
// })

// // Dùng getAttribute để lấy giá trị của attribue data-note
// btn.onclick = getNote
// function getNote(){
//     var note = this.getAttribute('data-note')
//     console.log(note)
// }

// sử dụng setAttribue để thay đổi ảnh
var img = document.querySelector('img')

img.onclick = changImage
function changImage(){
    var newImgSrc = "../../image/rivedSenery.jpg"
    this.setAttribute('src', newImgSrc)
}