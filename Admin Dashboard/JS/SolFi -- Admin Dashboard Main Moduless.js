

// Tab System
const adminTabs = document.getElementById('adminTabs');
const tabButtons = adminTabs.querySelectorAll('.tab-btn');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        const tabId = button.getAttribute('data-tab');
        document.getElementById(`${tabId}Section`).classList.add('active');
    });
});

// Initialize Data Tables and Charts
document.addEventListener('DOMContentLoaded', () => {
    // Load platform metrics
    updatePlatformMetrics();
    
    // Load users data
    renderUsersTable(usersData);
    
    // Load vendors data
    renderVendorsTable(vendorsData);
    
    // Load buyers data
    renderBuyersTable(buyersData);
    
    // Load loans data
    renderLoanCards(loansData.active, 'activeLoansContainer');
    renderLoanCards(loansData.completed, 'completedLoansContainer');
    renderLoanCards(loansData.defaulted, 'defaultedLoansContainer');
    
    // Load transactions data
    renderTransactionsTable(transactionsData);
    
    // Load support tickets
    renderTicketsTable(ticketsData);
    
    // Initialize charts
    initCharts();
});

function updatePlatformMetrics() {
    document.getElementById('platformBalance').textContent = platformData.totals.platformBalance;
    document.getElementById('totalVendors').textContent = platformData.totals.vendors;
    document.getElementById('totalBuyers').textContent = platformData.totals.buyers;
    document.getElementById('activeLoansCount').textContent = platformData.totals.activeLoans;
    document.getElementById('defaultedLoansCount').textContent = platformData.totals.defaultedLoans;
}

function renderUsersTable(users) {
    const tableBody = document.getElementById('usersTableBody');
    tableBody.innerHTML = '';
    
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>
                <div class="user-cell">
                    <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="${user.name}" width="36" height="36">
                    <span>${user.name}</span>
                </div>
            </td>
            <td>${user.email}</td>
            <td><span class="user-role role-${user.role}">${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span></td>
            <td><span class="status-badge status-${user.status}">${user.status.charAt(0).toUpperCase() + user.status.slice(1)}</span></td>
            <td>${user.lastActive}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn small-btn" onclick="viewUser('${user.id}')"><i class="fas fa-eye"></i></button>
                    <button class="btn small-btn" onclick="editUser('${user.id}')"><i class="fas fa-edit"></i></button>
                    <button class="btn small-btn danger-btn" onclick="deleteUser('${user.id}')"><i class="fas fa-trash"></i></button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function renderVendorsTable(vendors) {
    const tableBody = document.getElementById('vendorsTableBody');
    tableBody.innerHTML = '';
    
    vendors.forEach(vendor => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${vendor.id}</td>
            <td>
                <div class="user-cell">
                    <img src="${vendor.avatar || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'}" alt="${vendor.name}" width="36" height="36">
                    <span>${vendor.name}</span>
                </div>
            </td>
            <td>${vendor.services.join(', ')}</td>
            <td>${vendor.location}</td>
            <td>
                <div class="rating">
                    ${'★'.repeat(Math.floor(vendor.rating))}${'☆'.repeat(5 - Math.floor(vendor.rating))}
                    <span>(${vendor.rating.toFixed(1)})</span>
                </div>
            </td>
            <td><span class="status-badge status-${vendor.status}">${vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn small-btn" onclick="viewVendor('${vendor.id}')"><i class="fas fa-eye"></i></button>
                    <button class="btn small-btn" onclick="editVendor('${vendor.id}')"><i class="fas fa-edit"></i></button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function renderBuyersTable(buyers) {
    const tableBody = document.getElementById('buyersTableBody');
    tableBody.innerHTML = '';
    
    buyers.forEach(buyer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${buyer.id}</td>
            <td>
                <div class="user-cell">
                    <img src="${buyer.avatar || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'}" alt="${buyer.name}" width="36" height="36">
                    <span>${buyer.name}</span>
                </div>
            </td>
            <td>${buyer.purchases}</td>
            <td>${buyer.location}</td>
            <td>${buyer.trustScore}</td>
            <td><span class="status-badge status-${buyer.status}">${buyer.status.charAt(0).toUpperCase() + buyer.status.slice(1)}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn small-btn" onclick="viewBuyer('${buyer.id}')"><i class="fas fa-eye"></i></button>
                    <button class="btn small-btn" onclick="editBuyer('${buyer.id}')"><i class="fas fa-edit"></i></button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function renderLoanCards(loans, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    loans.forEach(loan => {
        const progress = calculateLoanProgress(loan);
        const card = document.createElement('div');
        card.className = 'loan-card';
        card.innerHTML = `
            <div class="loan-header">
                <span class="loan-id">${loan.id}</span>
                <span class="loan-status status-${loan.status}">${loan.status.toUpperCase()}</span>
            </div>
            <div class="loan-progress">
                <div class="loan-progress-bar" style="width: ${progress}%"></div>
            </div>
            <div class="loan-details">
                <div><i class="fas fa-user"></i> ${loan.borrower}</div>
                <div><i class="fas fa-money-bill-wave"></i> ${loan.amount}</div>
                <div><i class="fas fa-calendar-alt"></i> Issued: ${loan.issued}</div>
                ${loan.due ? `<div><i class="fas fa-clock"></i> Due: ${loan.due}</div>` : ''}
                ${loan.completed ? `<div><i class="fas fa-check-circle"></i> Completed: ${loan.completed}</div>` : ''}
                ${loan.overdue ? `<div><i class="fas fa-exclamation-triangle"></i> Overdue: ${loan.overdue} days</div>` : ''}
            </div>
            <div class="loan-actions">
                <button class="btn small-btn" onclick="viewLoanDetails('${loan.id}')">Details</button>
                ${loan.status === 'active' ? `<button class="btn small-btn primary-btn" onclick="recordPayment('${loan.id}')">Record Payment</button>` : ''}
            </div>
        `;
        container.appendChild(card);
    });
}

function calculateLoanProgress(loan) {
    if (loan.status === 'completed') return 100;
    if (loan.status === 'defaulted') return Math.min(100, Math.floor(Math.random() * 80));
    
    // For active loans, calculate based on payments
    const total = parseFloat(loan.amount.replace(/[^0-9.]/g, ''));
    const paid = loan.payments ? loan.payments.reduce((sum, payment) => sum + parseFloat(payment.amount.replace(/[^0-9.]/g, '')), 0) : 0;
    return Math.min(100, Math.round((paid / total) * 100));
}

function renderTransactionsTable(transactions) {
    const tableBody = document.getElementById('transactionsTableBody');
    tableBody.innerHTML = '';
    
    transactions.forEach(transaction => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${transaction.id}</td>
            <td>${transaction.date} ${transaction.time}</td>
            <td>${transaction.user}</td>
            <td>${transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}</td>
            <td>${transaction.amount}</td>
            <td><span class="transaction-status status-${transaction.status}">${transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}</span></td>
        `;
        tableBody.appendChild(row);
    });
}

function renderTicketsTable(tickets) {
    const tableBody = document.getElementById('ticketsTableBody');
    tableBody.innerHTML = '';
    
    tickets.forEach(ticket => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${ticket.id}</td>
            <td>${ticket.subject}</td>
            <td>${ticket.user}</td>
            <td><span class="ticket-priority priority-${ticket.priority}">${ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}</span></td>
            <td><span class="status-badge status-${ticket.status}">${ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}</span></td>
            <td>${ticket.createdAt}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn small-btn" onclick="viewTicket('${ticket.id}')"><i class="fas fa-eye"></i></button>
                    <button class="btn small-btn" onclick="replyTicket('${ticket.id}')"><i class="fas fa-reply"></i></button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Loan tab switching
const loanTabButtons = document.querySelectorAll('.loan-tab-btn');
loanTabButtons.forEach(button => {
    button.addEventListener('click', () => {
        loanTabButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.loan-content').forEach(content => {
            content.classList.remove('active');
        });
        
        button.classList.add('active');
        const tabId = button.getAttribute('data-loan-tab');
        document.getElementById(`${tabId}Loans`).classList.add('active');
    });
});

// Search functionality
document.getElementById('userSearch').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#usersTableBody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
});

document.getElementById('vendorSearch').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#vendorsTableBody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
});

document.getElementById('buyerSearch').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#buyersTableBody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
});

// Filter functionality
document.getElementById('applyFilters').addEventListener('click', () => {
    const type = document.getElementById('transactionType').value;
    const fromDate = document.getElementById('fromDate').value;
    const toDate = document.getElementById('toDate').value;
    
    let filtered = transactionsData;
    
    if (type !== 'all') {
        filtered = filtered.filter(t => t.type === type);
    }
    
    if (fromDate) {
        filtered = filtered.filter(t => t.date >= fromDate);
    }
    
    if (toDate) {
        filtered = filtered.filter(t => t.date <= toDate);
    }
    
    renderTransactionsTable(filtered);
});

document.getElementById('filterTickets').addEventListener('click', () => {
    const status = document.getElementById('ticketStatus').value;
    const priority = document.getElementById('ticketPriority').value;
    
    let filtered = ticketsData;
    
    if (status !== 'all') {
        filtered = filtered.filter(t => t.status === status);
    }
    
    if (priority !== 'all') {
        filtered = filtered.filter(t => t.priority === priority);
    }
    
    renderTicketsTable(filtered);
});

// Export System
document.getElementById('exportVendors').addEventListener('click', () => {
    showExportModal('vendors');
});

document.getElementById('exportBuyers').addEventListener('click', () => {
    showExportModal('buyers');
});

document.getElementById('exportUsers').addEventListener('click', () => {
    showExportModal('users');
});

function showExportModal(type) {
    const modal = document.getElementById('exportModal');
    const progressBar = document.getElementById('exportProgress');
    const progressText = document.getElementById('progressText');
    const exportActions = document.getElementById('exportActions');
    
    modal.style.display = 'flex';
    exportActions.style.display = 'none';
    progressBar.style.width = '0%';
    progressText.textContent = 'Preparing export...';
    
    // Simulate export progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 10;
        progressBar.style.width = `${Math.min(progress, 100)}%`;
        
        if (progress >= 100) {
            clearInterval(interval);
            progressText.textContent = 'Export complete!';
            exportActions.style.display = 'flex';
            
            // Set up download button
            document.getElementById('downloadExport').onclick = () => {
                downloadExportFile(type);
                modal.style.display = 'none';
            };
        }
    }, 200);
}

function downloadExportFile(type) {
    // In a real app, this would generate an actual file
    // For demo, we'll just show an alert
    alert(`Downloading ${type} data as CSV`);
    
    // Example of how this might work:
    // const data = type === 'vendors' ? vendorsData : buyersData;
    // const csv = convertToCSV(data);
    // const blob = new Blob([csv], { type: 'text/csv' });
    // const url = URL.createObjectURL(blob);
    // const a = document.createElement('a');
    // a.href = url;
    // a.download = `${type}_export_${new Date().toISOString().slice(0,10)}.csv`;
    // a.click();
}

// User Management
document.getElementById('addUserBtn').addEventListener('click', () => {
    document.getElementById('addUserModal').style.display = 'flex';
});

document.getElementById('cancelAddUser').addEventListener('click', () => {
    document.getElementById('addUserModal').style.display = 'none';
});

document.getElementById('addUserForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newUser = {
        id: `USR${Math.floor(1000 + Math.random() * 9000)}`,
        name: document.getElementById('userFullName').value,
        email: document.getElementById('userEmail').value,
        role: document.getElementById('userRole').value,
        status: "active",
        lastActive: new Date().toISOString().slice(0, 10),
        createdAt: new Date().toISOString().slice(0, 10)
    };
    
    usersData.unshift(newUser);
    renderUsersTable(usersData);
    document.getElementById('addUserModal').style.display = 'none';
    document.getElementById('addUserForm').reset();
    
    alert(`User ${newUser.name} added successfully!`);
});

// Settings Form
document.getElementById('generalSettingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    settingsData.platformName = document.getElementById('platformName').value;
    settingsData.defaultCurrency = document.getElementById('defaultCurrency').value;
    settingsData.interestRate = parseFloat(document.getElementById('interestRate').value);
    
    alert('General settings saved successfully!');
});

document.getElementById('securitySettingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    settingsData.passwordStrength = document.getElementById('passwordStrength').value;
    settingsData.enable2FA = document.getElementById('enable2FA').checked;
    
    alert('Security settings saved successfully!');
});

// Close modal when clicking X
document.querySelectorAll('.close-modal').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
        document.getElementById('exportModal').style.display = 'none';
        document.getElementById('addUserModal').style.display = 'none';
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === document.getElementById('exportModal')) {
        document.getElementById('exportModal').style.display = 'none';
    }
    if (e.target === document.getElementById('addUserModal')) {
        document.getElementById('addUserModal').style.display = 'none';
    }
});

// View functions (would be implemented with more detail in a real app)
function viewUser(userId) {
    const user = usersData.find(u => u.id === userId);
    alert(`Viewing user: ${user.name}\nEmail: ${user.email}\nRole: ${user.role}\nStatus: ${user.status}`);
}

function editUser(userId) {
    const user = usersData.find(u => u.id === userId);
    alert(`Editing user: ${user.name}`);
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        const index = usersData.findIndex(u => u.id === userId);
        usersData.splice(index, 1);
        renderUsersTable(usersData);
        alert('User deleted successfully');
    }
}

function viewVendor(vendorId) {
    const vendor = vendorsData.find(v => v.id === vendorId);
    alert(`Viewing vendor: ${vendor.name}\nServices: ${vendor.services.join(', ')}\nLocation: ${vendor.location}\nStatus: ${vendor.status}`);
}

function editVendor(vendorId) {
    const vendor = vendorsData.find(v => v.id === vendorId);
    alert(`Editing vendor: ${vendor.name}`);
}

function viewBuyer(buyerId) {
    const buyer = buyersData.find(b => b.id === buyerId);
    alert(`Viewing buyer: ${buyer.name}\nPurchases: ${buyer.purchases}\nLocation: ${buyer.location}\nStatus: ${buyer.status}`);
}

function editBuyer(buyerId) {
    const buyer = buyersData.find(b => b.id === buyerId);
    alert(`Editing buyer: ${buyer.name}`);
}

function viewLoanDetails(loanId) {
    let loan;
    if (loanId.startsWith('LN-10')) {
        loan = loansData.active.find(l => l.id === loanId);
    } else if (loanId.startsWith('LN-09')) {
        loan = loansData.completed.find(l => l.id === loanId);
    } else {
        loan = loansData.defaulted.find(l => l.id === loanId);
    }

    // Create modal content
    let modalContent = `
        <div class="loan-details-modal">
            <h3>Loan Details: ${loan.id}</h3>
            <div class="loan-info-grid">
                <div class="loan-info-item">
                    <span class="info-label">Borrower:</span>
                    <span class="info-value">${loan.borrower} (${loan.borrowerId})</span>
                </div>
                <div class="loan-info-item">
                    <span class="info-label">Amount:</span>
                    <span class="info-value">${loan.amount}</span>
                </div>
                <div class="loan-info-item">
                    <span class="info-label">Issued:</span>
                    <span class="info-value">${loan.issued}</span>
                </div>
                <div class="loan-info-item">
                    <span class="info-label">Status:</span>
                    <span class="info-value status-${loan.status}">${loan.status.charAt(0).toUpperCase() + loan.status.slice(1)}</span>
                </div>
                ${loan.due ? `
                <div class="loan-info-item">
                    <span class="info-label">Due Date:</span>
                    <span class="info-value">${loan.due}</span>
                </div>` : ''}
                ${loan.completed ? `
                <div class="loan-info-item">
                    <span class="info-label">Completed:</span>
                    <span class="info-value">${loan.completed}</span>
                </div>` : ''}
                ${loan.overdue ? `
                <div class="loan-info-item">
                    <span class="info-label">Overdue:</span>
                    <span class="info-value">${loan.overdue} days</span>
                </div>` : ''}
                <div class="loan-info-item">
                    <span class="info-label">Purpose:</span>
                    <span class="info-value">${loan.purpose}</span>
                </div>
                <div class="loan-info-item">
                    <span class="info-label">Interest Rate:</span>
                    <span class="info-value">${loan.interestRate}</span>
                </div>
            </div>
            
            <h4>Payment History</h4>
            ${loan.payments && loan.payments.length > 0 ? `
            <div class="payment-history">
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${loan.payments.map(payment => `
                        <tr>
                            <td>${payment.date}</td>
                            <td>${payment.amount}</td>
                            <td><span class="status-badge status-completed">Completed</span></td>
                        </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            ` : '<p>No payments recorded yet.</p>'}
            
            ${loan.status === 'active' ? `
            <div class="loan-actions">
                <button class="btn primary-btn" onclick="recordPayment('${loan.id}')">
                    <i class="fas fa-money-bill-wave"></i> Record Payment
                </button>
                <button class="btn secondary-btn" onclick="extendLoan('${loan.id}')">
                    <i class="fas fa-calendar-plus"></i> Extend Loan
                </button>
            </div>
            ` : ''}
            
            ${loan.status === 'defaulted' ? `
            <div class="loan-actions">
                <button class="btn danger-btn" onclick="initiateRecovery('${loan.id}')">
                    <i class="fas fa-gavel"></i> Initiate Recovery
                </button>
                <button class="btn secondary-btn" onclick="contactBorrower('${loan.id}')">
                    <i class="fas fa-phone"></i> Contact Borrower
                </button>
            </div>
            ` : ''}
        </div>
    `;

    // Create and show modal
    const modal = document.createElement('div');
    modal.className = 'custom-modal';
    modal.innerHTML = `
        <div class="custom-modal-content">
            <span class="custom-close-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
            ${modalContent}
        </div>
    `;
    document.body.appendChild(modal);
}

function recordPayment(loanId) {
    const loan = loansData.active.find(l => l.id === loanId);
    if (!loan) return;

    const paymentAmount = prompt(`Enter payment amount for loan ${loanId} (Remaining: ${loan.remaining || loan.amount}):`);
    if (!paymentAmount) return;

    // Validate payment amount
    const remaining = parseFloat(loan.remaining ? loan.remaining.replace(/[^0-9.]/g, '') : loan.amount.replace(/[^0-9.]/g, ''));
    const payment = parseFloat(paymentAmount.replace(/[^0-9.]/g, ''));
    
    if (isNaN(payment) || payment <= 0) {
        alert('Please enter a valid payment amount');
        return;
    }

    if (payment > remaining) {
        alert(`Payment amount cannot exceed remaining balance of ${loan.remaining || loan.amount}`);
        return;
    }

    // Record payment
    const paymentDate = new Date().toISOString().split('T')[0];
    const paymentRecord = {
        date: paymentDate,
        amount: `${payment.toLocaleString()} FCFA`
    };

    if (!loan.payments) {
        loan.payments = [];
    }
    loan.payments.push(paymentRecord);

    // Update remaining balance
    const newRemaining = remaining - payment;
    loan.remaining = `${newRemaining.toLocaleString()} FCFA`;

    // Check if loan is fully paid
    if (newRemaining <= 0) {
        loan.status = 'completed';
        loan.completed = paymentDate;
        
        // Move loan from active to completed
        const loanIndex = loansData.active.findIndex(l => l.id === loanId);
        if (loanIndex !== -1) {
            loansData.active.splice(loanIndex, 1);
            loansData.completed.unshift(loan);
        }
    }

    // Update UI
    renderLoanCards(loansData.active, 'activeLoansContainer');
    renderLoanCards(loansData.completed, 'completedLoansContainer');
    alert(`Payment of ${paymentRecord.amount} recorded successfully for loan ${loanId}`);
}

function extendLoan(loanId) {
    const loan = loansData.active.find(l => l.id === loanId);
    if (!loan) return;

    const currentDueDate = new Date(loan.due);
    const newDueDate = new Date(currentDueDate);
    newDueDate.setMonth(newDueDate.getMonth() + 1); // Extend by 1 month

    if (confirm(`Extend loan ${loanId} due date from ${loan.due} to ${newDueDate.toISOString().split('T')[0]}?`)) {
        loan.due = newDueDate.toISOString().split('T')[0];
        renderLoanCards(loansData.active, 'activeLoansContainer');
        alert(`Loan ${loanId} extended successfully. New due date: ${loan.due}`);
    }
}

function initiateRecovery(loanId) {
    const loan = loansData.defaulted.find(l => l.id === loanId);
    if (!loan) return;

    if (confirm(`Initiate recovery process for defaulted loan ${loanId} (Amount: ${loan.remaining || loan.amount})?`)) {
        // In a real app, this would trigger recovery workflow
        alert(`Recovery process initiated for loan ${loanId}. Our legal team will contact the borrower.`);
    }
}

function contactBorrower(loanId) {
    let loan;
    if (loanId.startsWith('LN-10')) {
        loan = loansData.active.find(l => l.id === loanId);
    } else if (loanId.startsWith('LN-09')) {
        loan = loansData.completed.find(l => l.id === loanId);
    } else {
        loan = loansData.defaulted.find(l => l.id === loanId);
    }

    // Find borrower contact info
    let borrower;
    if (loan.borrowerId.startsWith('V')) {
        borrower = vendorsData.find(v => v.id === loan.borrowerId);
    } else {
        borrower = buyersData.find(b => b.id === loan.borrowerId);
    }

    if (borrower && borrower.phone) {
        const message = `Contact borrower ${loan.borrower} about loan ${loanId} at phone number ${borrower.phone}?`;
        if (confirm(message)) {
            // In a real app, this might initiate a call or open messaging app
            alert(`Please contact ${loan.borrower} at ${borrower.phone} regarding loan ${loanId}`);
        }
    } else {
        alert('Borrower contact information not available');
    }
}

