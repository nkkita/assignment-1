let balance = 0;

function deposit() {
    let amount = Number(document.getElementById("amount").value);

    if (amount <= 0) {
        showMessage("Enter a valid deposit amount");
        return;
    }

    balance += amount;
    updateBalance();
    showMessage("Deposit successful");
}

function withdraw() {
    let amount = Number(document.getElementById("amount").value);

    if (amount <= 0) {
        showMessage("Enter a valid withdrawal amount");
        return;
    }

    if (amount > balance) {
        showMessage("Insufficient balance");
        return;
    }

    balance -= amount;
    updateBalance();
    showMessage("Withdrawal successful");
}

function checkBalance() {
    showMessage("Your balance is ₹" + balance);
}

function updateBalance() {
    document.getElementById("balance").innerText = balance;
    document.getElementById("amount").value = "";
}

function showMessage(msg) {
    document.getElementById("message").innerText = msg;
}
