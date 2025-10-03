 function startATM() {
            let balance = 1000;
            let pin = prompt("Enter your PIN:");

            if (pin === "2447") {
                alert("PIN accepted! Welcome to ATM.");
                let continueATM = true;

                while (continueATM) {
                    let choice = prompt(
                        "Choose an option:\n" +
                        "1. Withdraw\n" +
                        "2. Deposit\n" +
                        "3. Check Balance\n" +
                        "4. Exit"
                    );

                    if (choice === "1") {
                        let amount = parseInt(prompt("Enter amount to withdraw:"));
                        if (isNaN(amount) || amount <= 0) {
                            alert("Invalid amount!");
                        } else if (amount <= balance) {
                            balance -= amount;
                            alert("Withdrawal successful! New balance: " + balance);
                        } else {
                            alert("Insufficient balance!");
                        }
                    } else if (choice === "2") {
                        let amount = parseInt(prompt("Enter amount to deposit:"));
                        if (isNaN(amount) || amount <= 0) {
                            alert("Invalid amount!");
                        } else {
                            balance += amount;
                            alert("Deposit successful! New balance: " + balance);
                        }
                    } else if (choice === "3") {
                        alert("Your current balance is: " + balance);
                    } else if (choice === "4") {
                        alert("Thank you for using our ATM!");
                        continueATM = false;
                    } else {
                        alert("Invalid choice! Please try again.");
                    }

                    if (continueATM) {
                        continueATM = confirm("Do you want to perform another transaction?");
                    }
                }
            } else {
                alert("Incorrect PIN! Access denied.");
            }
        }