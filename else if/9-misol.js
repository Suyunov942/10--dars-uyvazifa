let tezlik=prompt('tezlikni kiriting');
if(0<= tezlik && tezlik<=30){
    console.log('sekin')
}else if(31<=tezlik && tezlik<=60){
    console.log(`o'rtacha`)
}else if(61<=tezlik && tezlik<=90){
    console.log('tez')
}else if(90<tezlik){
    console.log('juda tez')
}