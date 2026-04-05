// Load saved expenses
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Add new expense
function addExpense() {
    const name = document.getElementById('expenseName').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    if(name && amount && date){
        expenses.push({name, amount, category, date});
        localStorage.setItem('expenses', JSON.stringify(expenses));
        document.getElementById('expenseName').value = '';
        document.getElementById('amount').value = '';
        document.getElementById('date').value = '';
        updateExpenseList();
        updateSummary();
        updateChart();
    } else {
        alert("Please fill all fields!");
    }
}

// Update expense list
function updateExpenseList() {
    const ul = document.getElementById('expenseList');
    ul.innerHTML = '';
    expenses.forEach((e, index) => {
        let li = document.createElement('li');

        let color = e.category === "Food" ? "green" :
                    e.category === "Travel" ? "blue" :
                    e.category === "Shopping" ? "orange" : "purple";

        li.innerHTML = `${e.date} - ${e.name} - <span style="color:white; background-color:${color}; padding:2px 6px; border-radius:5px;">${e.category}</span> - ₹${e.amount}`;

        let delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.onclick = () => deleteExpense(index);
        li.appendChild(delBtn);

        ul.appendChild(li);
    });
}

// Delete expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    updateExpenseList();
    updateSummary();
    updateChart();
}

// Update summary
function updateSummary() {
    const summaryDiv = document.getElementById('summary');
    const summary = {};
    expenses.forEach(e => {
        summary[e.category] = (summary[e.category] || 0) + e.amount;
    });

    summaryDiv.innerHTML = '';
    for(let cat in summary){
        let color = cat === "Food" ? "green" : cat === "Travel" ? "blue" : cat === "Shopping" ? "orange" : "purple";
        summaryDiv.innerHTML += `<span style="color:${color}; font-size: 18px;">${cat}: ₹${summary[cat]}</span><br>`;
    }
}

// Chart.js setup
let ctx = document.getElementById('expenseChart').getContext('2d');
let expenseChart = new Chart(ctx, {
    type: 'pie',
    data: {
        labels: [],
        datasets: [{
            label: 'Expenses by Category',
            data: [],
            backgroundColor: ['green','blue','orange','purple']
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { position: 'bottom' },
            tooltip: { enabled: true }
        }
    }
});

// Update chart
function updateChart() {
    const summary = {};
    expenses.forEach(e => {
        summary[e.category] = (summary[e.category] || 0) + e.amount;
    });

    expenseChart.data.labels = Object.keys(summary);
    expenseChart.data.datasets[0].data = Object.values(summary);
    expenseChart.update();
}

// Initialize
window.onload = () => {
    updateExpenseList();
    updateSummary();
    updateChart();
}