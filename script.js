// GET DOM ELEMENTS
const totalBalance = document.getElementById('balance');
const moneyCredit = document.getElementById('money-credit'); 
const moneyDebit = document.getElementById('money-debit');
const list = document.getElementById('list');
const form = document.getElementById('add-form');
const reason = document.getElementById('reason');
const amount = document.getElementById('amount');

// array of transaction - to be replaced with local storage
const Transaction = [
    { id: 1, reason: 'Salary', amount: 5000},
    { id: 2, reason: 'Breakfast', amount: -20},
    { id: 3, reason: 'Lunch', amount: -30},
    { id: 4, reason: 'Dinner', amount: -60},
];

// GET TRANSACTION DATA FROM STORAGE
let transaction = Transaction;

// function to display Transaction in dom - history sections
function displayTransaction(transaction){
    // calculate transaction is credit or debit
    const type = transaction.amount > 0 ? '+' : '-';
    // create a list item for the transaction
    const TransactionLI = document.createElement('li');
    // determine class based on transaction type,if positive, then credit, otherwise debit
    TransactionLI.classList.add(transaction.amount > 0 ? 'credit' : 'debit');
    // assign the innerhtml for the transactionli
    TransactionLI.innerHTML = ` 
      ${transaction.reason} <span>${type}${transaction.amount}</span>
      <button class="delete-btn" onclick="deletetransaction(${transaction.id})">X</button>
    `;
    // add the li in the DOM under transaction history list
    list.appendChild(TransactionLI);
}

// function to show all balances
function updateBalance(){
    const transactionAmounts = transaction.map(transaction => transaction.amount);
    // calculate total balance value
    const totalBalance = transactionAmounts.reduce( (acc, amount) => (acc += amount), 0 );
    // calculate total credit balance
    const creditBalance = transactionAmounts
                          .filter(amount => amount > 0)
                          .reduce( (acc, amount) => (acc += amount), 0)
    // calculate total debit balance
    const debitBalance = transactionAmounts
                          .filter(amount => amount < 0)
                          .reduce( (acc, amount) => (acc += amount), 0 );
    // update values in the dom 
    balance.innerText = `$${totalBalance}`
    moneyCredit.innerText =  `$${creditBalance}`
    moneyDebit.innerText=   `$${debitBalance}`
}

// create a random id
function createId(){
    return Math.floor(Math.random() * 10000000000)
}

// fumction for form submit
function addtransaction(e) {
     e.preventDefault();
     // if
     if ( reason.value.trim() === '' || amount.value.trim() === '' ){
         alert('Please provide the reason and transaction amount')
     }
     else{
        const transactions = {
            id: createId(),
            reason: reason.value,
            amount: +amount.value
        }
        transaction.push(transactions);
        //
        displayTransaction(transactions);
        //
        updateBalance();
        // clear form feilds
        reason.value = '';
        amount.value = '';
     }
}

// function to delete a transaction from history
function deletetransaction(id){
     transaction = transaction.filter( transaction => transaction.id !== id );
     // again update the dom
     init();
}

//function to initiliaze the application
function init(){
    // clear all transaction history
    list.innerHTML = '';
    // display all transaction in db in the dom 
    transaction.forEach(displayTransaction);
    // update balance values
    updateBalance();
}

// event listener
// 1. listen for form submit to add a transaction
form.addEventListener('submit', addtransaction);

// initiliaze the application
init();