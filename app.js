// Step 1: Tell our Brain where to look to gather the input fields (The Envelopes)
const budgetInput = document.getElementById('total-budget');
// We select all inputs that have the class 'expense-input'
const expenseInputs = document.querySelectorAll('.expense-input');

// Step 2: Tell our Brain where to display the results (The Screens)
const displayExpenses = document.getElementById('display-expenses');
const displayRemaining = document.getElementById('display-remaining');

// Step 3: Create the Calculation function (The actual math process)
function calculateBudget() {
    // 3a. Read the Total Budget Box. If it's empty, act like it's 0.
    const totalBudget = parseFloat(budgetInput.value) || 0;

    // 3b. Sum up all the tiny envelopes into one total expense amount.
    let totalExpenses = 0;
    expenseInputs.forEach(input => {
        // Read each envelope. If it's empty, count it as 0.
        const expenseValue = parseFloat(input.value) || 0;
        totalExpenses = totalExpenses + expenseValue;
    });

    // 3c. Calculate what is left in the main box.
    const remainingBudget = totalBudget - totalExpenses;

    // 3d. Update the Display Screens with our newly calculated numbers, formatted as money.
    // The `.toFixed(2)` ensures we always show 2 decimal places (like $10.00)
    displayExpenses.textContent = '$' + totalExpenses.toFixed(2);
    displayRemaining.textContent = '$' + remainingBudget.toFixed(2);

    // Optional Polish: If they spend more than they have, turn the remaining text Red!
    if (remainingBudget < 0) {
        displayRemaining.style.color = '#fb7185'; // Red
    } else {
        displayRemaining.style.color = '#34d399'; // Green
    }
}

// Step 4: Wake up the Brain and tell it to listen. 
// Every single time someone types ("input" event) in ANY box, recalculate immediately.
budgetInput.addEventListener('input', calculateBudget);

expenseInputs.forEach(input => {
    input.addEventListener('input', calculateBudget);
});
