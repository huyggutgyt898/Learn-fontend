var Students = [
    {
        name: 'Hoàng Minh Hiếu',
        age: 19, 
        address: 'Tỉnh Đồng Nai',
        score: 8.5
    },
    {
        name: 'Phạm Quốc Khánh',
        age: 18,
        address: 'Tỉnh Đồng Tháp',
        score: 7.0
    },
    {
        name: 'Huỳnh Thiên Bảo',
        age: 18,
        address: 'Tỉnh Bến Tre',
        score: 6.5
    },
    {
        name: 'Nguyễn Trọng Hiểu',
        age: 19,
        address: 'Tỉnh Phú Yên',
        score: 9.5
    }
]

// Chỉ khi tất cả các phần tử của mảng đều đúng thì phương thứuc every mới trả về giá trị true.
var everyResult = Students.every(function (item){
    return item.age >= 18;
})
console.log("Kết quả của phương thức every: ", everyResult);


// Chỉ cần một phần tử của mảng đúng thì phương thức some sẽ trả về giá trị true.
var someResult = Students.some(function (item){
    return item.address === 'Tỉnh Đồng Nai';
})
console.log("Kết quả của phương thức some: ", someResult);


// Nó sẽ trả về giá trị của phần tử đầu tiên tìm được trong mảng
var findResult = Students.find(function (item){
    return item.age === 18;
})
console.log("Kết quả trả về của phương thức find: ", findResult);


// Nó sẽ trả về tất cả các phần tử tìm được trong mảng dưới dạng một mảng mới
var filterResult = Students.filter(function (item){
    return item.age === 18;
})
console.log("Kết quả trả về của phương thức filter: ", filterResult);

// Phương thức ForEach sẽ lặp qua từng phần tử trong mảng và thực hiện một hành động nào đó
var html = '<div>';
html += '<h3>Danh sách sinh viên: </h3>';
Students.forEach(function(item){
    html += `
            <p>Tên: ${item.name}</p>
            <p>Tuổi: ${item.age}</p>
            <p>Địa chỉ: ${item.address}</p>
            <p>Điểm: ${item.score}</p>
            `
})
html += '</div>';
document.getElementById('content').innerHTML = html;
