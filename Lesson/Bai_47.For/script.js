// debugger
// for (var index = 1; index <=5; index++)
// {
//     console.log(index);
// }

var Animals = ['Gà', 'Chó', 'Mèo', 'Sư Tử', 'Cá Sấu'];
// length = Animals.length;
// for (var index = 0; index < length; index++)
// {
//     console.log(Animals[index]);
// }


// Vòng lặp for in sử dụng cho mảng
for (var item in Animals)
{
    console.log(item); // đây là chỉ số của phần tử trong mảng
    console.log(Animals[item]);  // lấy ra giá trị của phần tử đó theo chỉ số
}
console.log('-----------------------------------------------------------------------------------------------');

// Vòng lặp for in sử dụng cho object
var Student = {
    FullName: "Nguyễn Văn A",
    Age: 30,
    Score: 8.5
}

for (var item in Student)
{
    console.log(item); // Lấy ra các property của object
    console.log(Student[item]); // lấy ra các giá trị của các property
}

for(var item of Animals)
{
    console.log(item); // Lấy ra giá trị của phần tử trong mảng
}

var htmlStr = '';
for (var item of Animals)
{
    htmlStr += `<p>${item}</p>`;
}

document.getElementById('show').innerHTML = htmlStr;