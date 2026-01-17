// 1. Viết hàm nhận giá trị của học sinh, nếu điểm nhở hơn 5 thì trả ra "Kém", bằng 5 thì trả ra "Trung bình", còn nếu lớn hơn 5 thì trả ra khá
function CheckScore(score){
    var result = "";
    if(score < 5){
        result = "Kém";
    }
    else if(score === 5){
        result = "Trung bình";
    }
    else {
        result = "Khá";
    }
    return result;
}

function Display1(){
    var score = Number(document.getElementById('txt-score').value);
    var result = CheckScore(score);
    document.getElementById('txt-result1').innerHTML = result;
}

// 2. Viết hàm kiểm tra 1 năm có phải năm nhuận ko, nếu là năm nhuận trả ra true, không phải trả ra false
// Năm nhuận là năm chia hết cho 400 hoặc là năm chia hết cho 4 nhưng không chia hết cho 100
function CheckLunarYear(year){
    var result = false;
    if(year % 100 === 0){
        if(year % 400 === 0){
            result = true;
        }
   }else{
        if(year % 4 === 0){
            result =true;
        }
   }
    return result;
}

console.log(CheckLunarYear(1900)); 

// 3. Viết hàm kiểm tra tuổi  nếu < 18 thì trả ra "Không đủ điều kiện kết hôn", nếu >= 18 thì trả ra "Đủ điều kiện kết hôn"
function CheckMarry(age){
    var result = "";
    if(age < 18){
        result = "Không đủ điều kiện kết hôn";
    }else{
        result = "Đủ điều kiện kết hôn";
    }
    return result;
}

var check = CheckMarry(20);
console.log(check);

var age = 16;
var check1 = age < 18 ? "Không đủ điều kiện kết hôn" : "Đủ điều kiện kết hôn";
console.log("Kết quả check1: ", check1);