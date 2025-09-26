let username=prompt("enter your username:");
let password=prompt("enter your password:");

if(username==="priyadharshini"  && password==="book123");
{
  
let borrow=confirm("Do you to borrow a book?");
if(borrow)
{
    let category=prompt("select your type of book:\nstory\nhistory\nscience");


switch(category)
{
    case "story":
        alert("YOU SELECTED STORY");
        break;
    case "history":
        alert("YOU SELECTED HISTORY ");
        break;
    case "science":
        alert("YOU SELECTED SCIENCE");
        break;
    default:
        alert("INVALID CATEGORY");
        

}
}
else
{
    alert("MAY BE NEXT TIME!GOOD BYE!");
}
}




