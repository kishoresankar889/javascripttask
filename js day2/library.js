let x=prompt("enter your username");
let y=prompt("enter your password");
let z;
if(x=="admin" && y=="12345")
    {
    let proceed =confirm("do you want to bowrrow a book");
    if(proceed){
        let z=prompt("select a book from the following list:\n1. Harry Potter\n2. The Lord of the Rings\n3. To Kill a Mockingbird\n4. Pride and Prejudice\n5. The Great Gatsby");
        switch(z){
            case "1":
                alert("You have borrowed 'Harry Potter'");
                break;
            case "2":
                alert("You have borrowed 'The Lord of the Rings'");
                break;
            case "3":
                alert("You have borrowed 'To Kill a Mockingbird'");
                break;
            case "4":
                alert("You have borrowed 'Pride and Prejudice'");
                break;
            case "5":
                alert("You have borrowed 'The Great Gatsby'");
                break;
            default:
                alert("Invalid selection");
        }
    } else {
        alert("Thank you for visiting the library");
    }
} else {
    alert("Invalid username or password");
}