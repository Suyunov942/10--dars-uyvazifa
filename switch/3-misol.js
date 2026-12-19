let son1 = Number(prompt('birinchi sonni kiriting'));
let son2 = Number(prompt('ikkinchi sonni kiriting'));
let amallar= prompt('amallardan birini kiriting +,*,/,-');
 switch(amallar){
    case '+':
        console.log(son1+son2)
        break;
    
    case '-':
        console.log(son1-son2)
        break;

    case '*':
        console.log(son1*son2)
        break;
    case'/':
       if (son2 == 0) {
            console.log('0 ga bo‘lish mumkin emas');
        } else {
            console.log(son1 / son2);
        }
        break;
    default:
        console.log('notugri amal kiritdingiz');
        

 }