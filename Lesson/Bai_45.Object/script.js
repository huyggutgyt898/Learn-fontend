var Email = 'EmailAdress';

var student = 
{
    ['Full-Name']: 'Hoàng Minh Hiếu', // Nếu muốn đặt property có kí tự gạch ngang thì phải để trong dấu ngoặc vuông và dấu nháy đơn
    Age: 19,
    Address: 'Tỉnh Bình Phước',
    [Email]: 'hoanghieu1722006@gmail.com', 

    // cách thứ nhất để thêm hàm 
    Hello: function(){
        return 'Hello world';
    },

    // Đây là cách thứ 2
    GetInfor(){
        return `Tên: ${this["Full-Name"]}, Tuổi: ${this.Age}, Địa chỉ: ${this.Address}`;
    }
}

student.Age = 22;

//delete student.Age;

student.Score = 9;
console.log(student);
console.log(student.Age);
console.log(student['Address']);
console.log(student['EmailAdress']);
console.log(student[Email]);   // Khuyến nghị nên dùng cách này để gọi property trong ojbect vì đây là tên biến và sẽ ko bị thay đổi nhưng giá trị như cách trên thì lại có

console.log(student.Hello());
console.log(student.GetInfor());