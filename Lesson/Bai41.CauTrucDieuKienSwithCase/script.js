// Viết 1 hàm nhận vào một mã status code và trả ra các message tương ứng 
// 200 => ok;   401 => unauthorized; 403 => forbident;   404 => not found, 
// 500 => server error, nằm ngoài các mã này thì trả về undefined

function GetMessage(statuscode){
    var message = '';
    switch(statuscode){
        case 200:
            message = 'ok';
            break;
        case 401:
            message = 'unauthoirzed';
            break;
        case 403:
            message = 'forbident';
            break;
        case 404:
            message = 'not found';
            break;
        case 500:
            message = 'server error';
            break;
        default:
            message = 'undefined';
            break;
    }
    return message;
}

function Display(){
    var StatusCode = Number(document.getElementById('txt-StatusCode').value);
    var result = GetMessage(StatusCode);
    document.getElementById('result').innerHTML = result;
}