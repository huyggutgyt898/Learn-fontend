// var date = new Date();
// console.log('Today: ', date);
// console.log('Year: ', date.getFullYear());
// console.log('Month: ', date.getMonth() + 1); // Tháng được cài đặt sẵn bắt đầu từ 0 vì vậy cần cộng thêm 1 cho chính xác
// console.log('Date: ', date.getDate());

console.log('PI=', Math.PI);

var number = 3.227;
console.log('Làm tròn: ', Math.round(number)); // Làm tròn số theo nguyên tắc toán học
console.log('Làm tròn trên: ', Math.ceil(number)); // Làm tròn trên
console.log('Làm tròn dưới: ', Math.floor(3.9999)); // Làm tròn dưới

console.log('random: ', Math.random()); // Trả về số thập phân ngẫu nhiên từ 0 đến 1
console.log('ramdom from 0 to 100: ', Math.round(Math.random() * 100)); // Trả về một số ngẫu nhiên từ 0 cho đến 100

console.log('pow: ', Math.pow(2, 3)); // Lũy thừa 2^3
console.log('sqrt: ', Math.sqrt(25)); // Căn bậc 2 của 25
console.log('abs: ', Math.abs(-32)); // Giá trị tuyệt đối

console.log('max: ', Math.max(4, 0, -7, 45, 8, -23)); // Tìm số lớn nhất
console.log('min: ', Math.min(4, 0, -7, 45, 8, -23)); // Tìm số nhỏ nhất
