let harorat = prompt("Haroratni kiriting");

if(harorat<0){
    console.log('juda sovuq')
}else if(0<=harorat && harorat<=15){
    console.log('sovuq')
}else if(16<=harorat && harorat<25){
    console.log('iliq')
}else if(26<=harorat && harorat<=35){
    console.log('issiq')
}else if(harorat>=35){
    console.log('juda issiq')
}