// all dom elements
const balanceEL = document.getElementById("current-balance");
const incomeEl = document.getElementById("income-amount");
const expenseEl = document.getElementById("expense-amount");
const transactionList = document.getElementById("transaction-list");
const descriptionEl = document.getElementById("description");
const addAmountEl = document.getElementById("amount");
const addBtnEl = document.getElementById("add-btn");
const formEl = document.getElementById("transaction-form");
const resetBtn = document.getElementById("reset-btn");

console.log(formEl,addBtnEl,addAmountEl,descriptionEl,transactionList,expenseEl,incomeEl,balanceEL);




// variables needed

let balance = 0;
let income = 0;
let expense = 0;

formEl.addEventListener("submit",addtransaction)
window.addEventListener("DOMContentLoaded", () => {
    console.log("reloading the data")
    console.log(transactionArray.map(x => typeof x));
    console.log(JSON.parse(localStorage.getItem("state")));
    console.log(state.expense)


    loadState();
    rebuildUi();
})

resetBtn.addEventListener("click", resetTracker)



function addtransaction(e){
    e.preventDefault();
    let description= descriptionEl.value.trim();
    let amount = Number(addAmountEl.value);
    console.log("updated")
    
    if(amount < 0 && Math.abs(amount)> balance){
        console.log("insufficent balance")
        descriptionEl.value="";
        addAmountEl.value="";
        alert("insufficent balance")
        return;
        
        

    }
    else{
        const li = document.createElement("li");
        li.textContent = description + " "+amount+"$";
        transactionList.insertBefore(li, transactionList.firstChild);
        updateBalance();
        transactionArray.push(li.textContent);
        state.transactionList = transactionArray;
        if (amount > 0) {
            li.classList.add("positive");
        } else {
            li.classList.add("negative");
        }
        if(amount>0){updateIncome();}
        else{
        updateExpense();}
        
    }
    descriptionEl.value="";
    addAmountEl.value="";
    saveState();
   
}

function updateBalance(){
    let amount = Number(addAmountEl.value);
    balance += amount;
    balanceEL.textContent= "$"+ balance;
    state.balance = balance;
    console.log(`balance update`)
}

function updateIncome(){
    let amount = Number(addAmountEl.value);
    income +=amount;
    state.income = income;
    console.log(income)
    incomeEl.textContent = "$"+income
console.log(`income updated`)
}

function updateExpense(){
    let amount = Number(addAmountEl.value);
    expense += Math.abs(amount);
    expenseEl.textContent="$"+ expense;
    state.expense = expense;
console.log(`expense updated`)
}


// trying to add persistence
let state ={
    "transactionList":[],
    "balance": 0,
    "income": 0,
    "expense":0
}



let transactionArray = []


function saveState(){
    localStorage.setItem("state",JSON.stringify(state))
}

function loadState(){
    const saved = localStorage.getItem("state");
    if(saved){
        state = JSON.parse(saved);
    }
    
}

function rebuildUi(){
    balanceEL.textContent = "$"+ state.balance;
    incomeEl.textContent= "$" +state.income;
    expenseEl.textContent = "$" +state.expense;
    const listTrans = state.transactionList;
    transactionArray = state.transactionList;
    balance = Number(state.balance);
    income = Number(state.income);
    expense = Number(state.expense);

    for(list of listTrans){
        const li= document.createElement("li")
        li.textContent = list;
        console.log(list)
        const value = Number(list.split(" ").pop().replace("$",""));
        console.log(value)
         // last word = amount
        if (value > 0) {
            li.classList.add("positive");
        }
        else {
            li.classList.add("negative");
        }
        transactionList.insertBefore(li,transactionList.firstChild);


    }
}

// adding reset tracker functionality
function resetTracker(){
    console.log("tracker reset")
    localStorage.removeItem("state")
    transactionList.textContent= "";
    balanceEL.textContent="$"+0;
    incomeEl.textContent="$"+0;
    expenseEl.textContent="$"+0;
    balance=0;
    expense=0;
    income=0;
    transactionArray=[];

    state ={
    "transactionList":[],
    "balance": 0,
    "income": 0,
    "expense":0
}



}












