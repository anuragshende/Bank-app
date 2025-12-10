let Name = document.querySelector(".name");
let sb = document.querySelector(".save");
let un = document.querySelector(".user");
let dp = document.querySelector(".deposite");
let amount = document.querySelector(".amount");
let balance = document.querySelector(".balance");
let withdraw = document.querySelector(".Withdraw");
let transfaer = document.querySelector(".transfer");
let Receive = document.querySelector(".receiver");
let tm = document.querySelector(".number");

let currentBalance = 0;

// --------- ACCOUNT CREATION ---------
sb.addEventListener("click", () => {
    if (Name.value == "") {
        alert("Enter the Name");
        return;
    }

    un.innerHTML = Name.value;
    Name.value = "";
    alert("Account created");
});

// --------- DEPOSIT ---------
dp.addEventListener("click", () => {
    let am = Number(amount.value);

    if (amount.value == "" || am <= 0) {
        alert("Enter valid amount");
        return;
    }

    currentBalance += am;
    balance.innerHTML = currentBalance;

    addhistory(`Deposited ₹${am} on ${new Date().toLocaleString()}`);

    amount.value = "";
});

// --------- WITHDRAW ---------
withdraw.addEventListener("click", () => {
    let wm = Number(amount.value);

    if (amount.value == "" || wm <= 0) {
        alert("Enter valid amount");
        return;
    }

    if (wm > currentBalance) {
        alert("Insufficient balance");
        return;
    }

    currentBalance -= wm;
    balance.innerHTML = currentBalance;

    addhistory(`Withdrew ₹${wm} on ${new Date().toLocaleString()}`);

    amount.value = "";
});

// --------- TRANSFER ---------
transfaer.addEventListener("click", () => {
    
    let rName = Receive.value;
    let tAmount = Number(tm.value);

    if (rName == "") {
        alert("Enter Receiver Name");
        return;
    }
    if (tm.value == "" || tAmount <= 0) {
        alert("Enter valid Transfer Amount");
        return;
    }
    if (tAmount > currentBalance) {
        alert("Insufficient Balance");
        return;
    }

    currentBalance -= tAmount;
    balance.innerHTML = currentBalance;

    addhistory(`Transferred ₹${tAmount} to ${rName} on ${new Date().toLocaleString()}`);

    tm.value = "";
    Receive.value = "";
});

// --------- ADD TRANSACTION HISTORY ---------
function addhistory(text) {

    let div = document.createElement("div");
    div.className = "trans-item";

    div.innerHTML = `
         <span>${text}</span>
         <button class="delete">Delete</button>
    `;

    // Correct delete button
    div.querySelector(".delete").addEventListener("click", () => {
        div.remove();
    });

    document.querySelector(".history").appendChild(div);
}
