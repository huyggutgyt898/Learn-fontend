function PrintInfor(){
    console.log("Hello world");
}

PrintInfor();

function PrintInfor1(content){
    debugger
    console.log(content);
}

PrintInfor1("Xin chào Javascript");

// Tính diện tích hình chữ nhật
function TinhDienTinhHCN(cd, cr){
    var kq = cd * cr;
    return kq;
}

debugger
var result = TinhDienTinhHCN(3, 8);

function Display(){
    var cd = Number(document.getElementById('txt-cd').value);
    var cr = Number(document.getElementById('txt-cr').value);
    var result = TinhDienTinhHCN(cd, cr);
    document.getElementById('txt-dt').innerHTML = result;
}