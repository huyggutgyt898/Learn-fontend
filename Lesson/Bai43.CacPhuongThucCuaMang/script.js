var languages = ['c', 'ruby', 'Java', 'php'];

// console.log(languages.toString()); // hiển thị ra danh sách các phần tử của mảng trong cửa sổ console và cách nhau bởi dấu phẩy.
// console.log(languages.join(' + ')); // cũng hiển thị ra danh sách các phần tử và cách nhau bởi một kí tự tùy ý

//console.log(languages.pop());  => Xóa một phần tử ở cuối mảng
//console.log(languages.push('python', 'Java'));     =>  thêm vào một hay nhiều phần tử ở cuối mảng

//console.log(languages.shift()); => xóa đi phần tử ở đầu mảng
//console.log(languages.unshift('ruby')); => Thêm vào một hay nhiều phần tử vào đầu mảng

// console.log(languages.slice(1,3)); // lấy ra các phần tử trong mảng với chỉ số đầu tiên là vị trí bắt đầu lấy và sẽ lấy đến trước vị trí sau
// console.log(languages.slice(0)); // lấy ra toàn bộ tử mảng
// console.log(languages.slice(-2, -1)); //  chỉ số 0 sẽ ở cuối mảng sang trái vị là các vị trí âm nhỏ dần và sẽ lấy tử phải sang trái bắt đầu từ vị trí lớn hơn cho đến trước vị trí nhỏ hơn
// console.log(languages.slice(2)); => bắt đầu từ chỉ số đó cho đến khi lấy hết mảng

var fruits = ['cam', 'nhãn', 'chôm chôm'];
// console.log(languages.concat(fruits)); => ghép 2 mảng lại vơi nhau thành cùng một mảng

console.log(languages.splice(1,2));   //=> xóa đi phần tử theo chỉ số đầu và tham số thứ 2 truyền vào là số phần tử được xóa kế tiếp kể từ chỉ số đầu tiên
console.log(languages.splice(1,1, 'JavaScript', 'python'));

console.log(languages.sort());   // sắp xếp các phần tử theo bảng chữ cái Apha B
console.log(languages.reverse()); // Đảo ngược tất cả các phần tử 