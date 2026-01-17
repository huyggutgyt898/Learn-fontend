var number1 = 7;
var number2 = 23;

console.log("Kết quả của phép cộng: ", number1 + number2);
console.log("Kết quả của phép trừ: ", number1 - number2);
console.log("Kết quả của phép nhân: ", number1 * number2);
console.log("Kết quả của phép chia: ", number2 / number1);
console.log("Kết quả của phép lấy dư: ", number2 % number1);

// number1 ++;
// number2 --;


console.log(`Giá trị của number1 sau khi tăng lên 1: ${number1}, gia trị của number2 sau khi giảm đi 2: ${number2}`);
number1A = ++number1; // tăng giá trị của number1 lên 1 rồi mới gán
console.log("Gia trị của number1A: ", number1A);

// number1 = number1 + 3;
number1+= 3; // tương đương với câu lệnh trên
console.log("Giá trị của number1: ", number1);


// var check = 5 == "5";  // Kết quả là true vì chỉ so sánh giá trị
var check = 5 === "5"; // kết quả là false vì nó so sánh cả kiểu dữ liệu
console.log("Kết quả của phép so sánh: ", check);

// var check1 = 7 != "7"; // Kết quả trả về false vì nó có giá trị bằng nhau mà chưa xét đến kiểu dữ liệu
var check1 = 7 !== "7"; // Kết quả trả về là true vì nó khác kiểu dữ liệu mặc dù nó cùng giá trị
console.log("Kết quả của phép so sánh check1: ", check1);

var check2 = 9 > 5;
console.log("Kết quả trả về của phép so sánh check2: ", check2);

// var check3 = 3 > 1 &&  8%2 === 0;
var check3 = 3 < 1 && 8%2 === 0;
console.log("Kết quả trả về của phép so sánh check3: ", check3);

// var check4 = 3 < 1 || 8%2 === 0;
var check4 = 1 > 2 || 8 === "8";
console.log("Kết quả trả về của phép so sánh check4: ", check4);

var check5 = !(check4 = 1 > 2 || 8 === "8");
console.log("Kết quả của biểu thức check4 sau khi phủ đinh: ", check5);