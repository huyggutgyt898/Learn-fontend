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

var mapResult = Students.map(function(item, index){
    return {
        Index: index + 1,
        FullName: item.name,
        Age: item.age,
        Address: item.address,
        Score: item.score,
        Detail: `Tên: ${item.name}, Tuổi: ${item.age}`
    }
})
console.log(mapResult);

var title = ` <h3>Danh sách sinh viên: </h3>`;
var list = Students.map(function(item){ // hap map luôn trả về một mảng mới
    return `<div>
            <p>Tên: ${item.name}</p>
            <p>Tuổi: ${item.age}</p>
            <p>Địa chỉ: ${item.address}</p>
            <p>Điểm: ${item.score}</p>
        </div>`
})

var html = [title + list].join(''); // join giúp biến từ mảng thành chuỗi
document.getElementById('content').innerHTML = html; //innerHTML chỉ nhận chuỗi HTML