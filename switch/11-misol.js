
let tezlik = Number(prompt('tezligini kiriting'));

switch (true) {
    case (tezlik >= 0 && tezlik <= 30):
        console.log('sekin');
        break;

    case (tezlik >= 31 && tezlik <= 60):
        console.log(`o'rtacha`);
        break;

    case (tezlik >= 61 && tezlik <= 90):
        console.log('tez');
        break;

    case (tezlik > 90):
        console.log('juda tez');
        break;
}
