function summa(arr) {
    var sum = 0;

    for(var i = 0; i < arr.length; i++)
        sum += arr[i];

    console.log(sum);
}

var array = [4, 5, 2];
var array_2 = [4, 5, 2, 9];
var array_3 = [4, 5, 2, 1];

summa(array);
summa(array_2);
summa(array_3);