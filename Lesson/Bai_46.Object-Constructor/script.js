// Object có chứa các property nhưng chỉ lấy được thông tin từ 1 sinh viên 
var student1 = {
    FullName: 'Hoàng Minh Hiếu',
    Age: 19,
    Address: 'Bình Phước',
    GetInfor(){
        return `Full name: ${this.FullName}, Age: ${this.Age}, Address: ${this.Address}`;
    }
}


// Đây là một constructor trong một hàm và nó liên kết các thuộc tính với object thông qua từ khóa "this" và có thể tái sử dụng lại code 
function Student(fullName, age, address){
    this.FullName = fullName;
    this.Age = age;
    this.Address = address;
    this.GetInfor = function(){
        return `Full name: ${this.FullName}, Age: ${this.Age}, Address: ${this.Address}`;
    }
}

console.log(student1);
console.log(student1.GetInfor());

// Cách Tái sử dụng lại từ 1 hàm constructor
var SV_Teo = new Student('Teo', 20, 'Tỉnh Đồng Nai');
console.log("Thông tin của sinh viên Tèo: ",SV_Teo.GetInfor());