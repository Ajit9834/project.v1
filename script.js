document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('nav a');
    const calculators = document.querySelectorAll('.calculator');

    links.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const targetId = link.getAttribute('href').substring(1);
            calculators.forEach(calculator => {
                if (calculator.id === targetId) {
                    calculator.style.display = 'block';
                } else {
                    calculator.style.display = 'none';
                }
            });
        });
    });

    // Initially activate the first link
    links[0].classList.add('active');
    calculators[0].style.display = 'block';
});

function calculateSIP() {
    const amount = parseFloat(document.getElementById('sip-amount').value);
    const rate = parseFloat(document.getElementById('sip-rate').value);
    const time = parseFloat(document.getElementById('sip-time').value);

    if (isNaN(amount) || isNaN(rate) || isNaN(time)) {
        alert("Please enter valid numbers");
        return;
    }

    const monthlyRate = rate / 12 / 100;
    const months = time * 12;
    const totalValue = amount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    const investedAmount = amount * months;
    const estimatedReturns = totalValue - investedAmount;

    document.getElementById('sip-invested').textContent = `₹${investedAmount.toFixed(2)}`;
    document.getElementById('sip-returns').textContent = `₹${estimatedReturns.toFixed(2)}`;
    document.getElementById('sip-total').textContent = `₹${totalValue.toFixed(2)}`;
}

function calculateMF() {
    const amount = parseFloat(document.getElementById('mf-amount').value);
    const rate = parseFloat(document.getElementById('mf-rate').value);
    const time = parseFloat(document.getElementById('mf-time').value);

    if (isNaN(amount) || isNaN(rate) || isNaN(time)) {
        alert("Please enter valid numbers");
        return;
    }

    const totalValue = amount * Math.pow((1 + rate / 100), time);
    const estimatedReturns = totalValue - amount;

    document.getElementById('mf-invested').textContent = `₹${amount.toFixed(2)}`;
    document.getElementById('mf-returns').textContent = `₹${estimatedReturns.toFixed(2)}`;
    document.getElementById('mf-total').textContent = `₹${totalValue.toFixed(2)}`;
}

function calculateCG() {
    const buyPrice = parseFloat(document.getElementById('cg-buy').value);
    const sellPrice = parseFloat(document.getElementById('cg-sell').value);
    const time = parseFloat(document.getElementById('cg-time').value);

    if (isNaN(buyPrice) || isNaN(sellPrice) || isNaN(time)) {
        alert("Please enter valid numbers");
        return;
    }

    const capitalGain = sellPrice - buyPrice;
    let taxableGain = 0;

    if (capitalGain > 0) {
        if (time > 1) { // Long-term capital gain
            taxableGain = capitalGain > 100000 ? (capitalGain - 100000) * 0.10 : 0;
        } else { // Short-term capital gain
            taxableGain = capitalGain * 0.15;
        }
    }

    document.getElementById('cg-gain').textContent = `₹${capitalGain.toFixed(2)}`;
    document.getElementById('cg-taxable').textContent = `₹${taxableGain.toFixed(2)}`;
}

function calculateEMI() {
    const amount = parseFloat(document.getElementById('emi-amount').value);
    const rate = parseFloat(document.getElementById('emi-rate').value);
    const time = parseFloat(document.getElementById('emi-time').value);

    if (isNaN(amount) || isNaN(rate) || isNaN(time)) {
        alert("Please enter valid numbers");
        return;
    }

    const monthlyRate = rate / 12 / 100;
    const months = time * 12;
    const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - amount;

    document.getElementById('emi-monthly').textContent = `₹${emi.toFixed(2)}`;
    document.getElementById('emi-interest').textContent = `₹${totalInterest.toFixed(2)}`;
    document.getElementById('emi-total').textContent = `₹${totalPayment.toFixed(2)}`;
}

function calculateFD() {
    const amount = parseFloat(document.getElementById('fd-amount').value);
    const rate = parseFloat(document.getElementById('fd-rate').value);
    const time = parseFloat(document.getElementById('fd-time').value);

    if (isNaN(amount) || isNaN(rate) || isNaN(time)) {
        alert("Please enter valid numbers");
        return;
    }

    const maturityValue = amount * Math.pow((1 + rate / 100), time);
    const totalInterest = maturityValue - amount;

    document.getElementById('fd-principal').textContent = `₹${amount.toFixed(2)}`;
    document.getElementById('fd-interest').textContent = `₹${totalInterest.toFixed(2)}`;
    document.getElementById('fd-maturity').textContent = `₹${maturityValue.toFixed(2)}`;
}

function calculateRE() {
    const propertyValue = parseFloat(document.getElementById('re-property-value').value);
    const downPayment = parseFloat(document.getElementById('re-down-payment').value);
    const interestRate = parseFloat(document.getElementById('re-interest-rate').value);
    const loanTerm = parseFloat(document.getElementById('re-loan-term').value);
    const rentalIncome = parseFloat(document.getElementById('re-rental-income').value);

    if (isNaN(propertyValue) || isNaN(downPayment) || isNaN(interestRate) || isNaN(loanTerm) || isNaN(rentalIncome)) {
        alert("Please enter valid numbers");
        return;
    }

    const loanAmount = propertyValue - downPayment;
    const monthlyRate = interestRate / 12 / 100;
    const months = loanTerm * 12;
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const netCashflow = rentalIncome - emi;
    const capRate = (rentalIncome * 12 / propertyValue) * 100;

    document.getElementById('re-loan-amount').textContent = `₹${loanAmount.toFixed(2)}`;
    document.getElementById('re-emi').textContent = `₹${emi.toFixed(2)}`;
    document.getElementById('re-cashflow').textContent = `₹${netCashflow.toFixed(2)}`;
    document.getElementById('re-cap-rate').textContent = `${capRate.toFixed(2)}%`;
}
