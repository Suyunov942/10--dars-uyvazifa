let son = 1;
let yigindi = 0;

while (son <= 10) {
    let raqam = Number(prompt(son + '-sonni kiriting'));

    yigindi = yigindi + raqam;

    son++;
}

console.log('kiritilgan sonlar yigindisi', yigindi);
