let pul = prompt ('pul miqdorini kiriting');
 if(0 == pul){
    console.log('hisobingiz bosh')
 }else if(1<=pul && pul<=100000){
    console.log(`mablag'ingiz kam`)
 }else if(100001<=pul && pul<=1000000){
    console.log(`mablag'ingiz yetarli`)
 }else if(1000000<pul){
    console.log(`mablag'ingiz ko'p`)
 }