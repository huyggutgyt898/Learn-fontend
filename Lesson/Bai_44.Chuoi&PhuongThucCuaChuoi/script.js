// var content = 'Cùng \\nhau \\học "lập trình" frontend';
// console.log(content);

var fullName = "Hoàng Minh Hiếu";
var age = 20;
var address = 'Bình Phước';
console.log(`Tên: ${fullName}, Tuổi: ${age}, Địa chỉ: ${address}`);

var content1 = "This is my house and I visit it house";
console.log('Chiều dài của chuỗi content1: ', content1.length); 

console.log(content1.indexOf('my')); 
console.log(content1.lastIndexOf('is'));

console.log(content1.slice(5)); // lấy từ phần tử thứ 5 cho đến hết chuỗi
console.log(content1.slice(0)); // sao chép toàn bộ phần tử trong chuỗi
console.log(content1.slice(8, 10)); // lấy từ phần tử thứ 8 cho đến trước phần tử thứ 10(9)

console.log(content1.replace('house', 'bike')); // thay thế từ house đầu tiên xuất hiện trong chuỗi bằng từ bike
console.log(content1.replace(/house/g, 'bag'));   // Thay thế toàn bộ từ house thành bag trong chuỗi

console.log(content1.toUpperCase()); // Chuyển tất cả chữ trong chuỗi thành viết hoa
console.log(content1.toLowerCase()); // Chuyển tất cả chữ trong chuỗi thành viết thường

var content2 = 'Hello font-end';
console.log(content2);  
console.log(content2.trim()); // Loại bỏ đi khoảng trắng của đầu chuỗi và cuỗi chuỗi

console.log(content2.split()); // Trong split ko truyền một đối số gì thì hàm sẽ chứa một phần tử là của chuỗi đó luôn
console.log(content2.split('')) // Nếu truyền vào một kí tự ko có gì thì hàm sẽ có số lượng phần tử bằng chính độ dài của chuỗi ban đầu
console.log(content2.split(' ')); // Nếu truyền vào kí tự dấu cách thì hàm sẽ tách thành các chuỗi ngăn cách nhau bởi khoảng trắng tạo thành 1 phần tử(số lượng phần tử của mảng = khoảng trắng + 1)
