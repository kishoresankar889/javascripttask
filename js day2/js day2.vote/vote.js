let userName = prompt("Enter your name:");
let age=true;
while(age==true){
    let userAge = prompt("Enter your age:");
    if(userAge >= 18){
        alert(userName + ", " + userAge + ", you are eligible to vote.");
    }else{
        alert(userName + ", " + userAge + ", you are not eligible to vote.");
    }
    age = confirm("would you like to reload the page?");
    if(age==false){
        alert("Thank you for visiting!");
    }
}