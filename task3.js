function checkeligiblity(){
let username=prompt("What is your name?");
let userage=prompt("How old are you?");
userage=Number(userage);
if (userage>=18){
    alert("HELLO"+username+ ",You are eligible for vote");

}
else{
    alert("SORRY "+username+ "You are not eligible for vote");
}
let again=confirm("Do you want check again?");
if(again){
    checkeligiblity();
} else{
    alert("Good bye!")
}
}
checkeligiblity();