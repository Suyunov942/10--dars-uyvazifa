let son = Number(prompt('son kiriting , nol toxtatadi'));

let yigindi = 0;
while (son != 0) {
    yigindi = yigindi + son;

    son = Number(prompt('yana kiriting, nol toxtatadi'));
}
console.log('yigindi', yigindi);
