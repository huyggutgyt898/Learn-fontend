var fruits = ['cam', 'quýt', 'lê', 'chanh', 'dưa hấu', 'bưởi', 'mãng cầu'];
for( var item in fruits){
    if(fruits[item] === 'chanh'){
        break;
    }
    console.log(fruits[item]);
}

for(var item in fruits){
    if(item == 4){
        continue;
    }
    console.log(fruits[item]);
}