  // Users Data
  const usersData = [
    {
        id: "ADM001",
        name: "Admin User",
        email: "admin@solfi.com",
        role: "admin",
        status: "active",
        lastActive: "2025-08-15 14:30",
        createdAt: "2025-01-01"
    },
    {
        id: "V001",
        name: "Alice Tailors",
        email: "alice@tailors.com",
        role: "vendor",
        status: "active",
        lastActive: "2025-08-14 09:15",
        createdAt: "2025-01-15"
    },
    {
        id: "B001",
        name: "Marcellin N.",
        email: "marcellin@example.com",
        role: "buyer",
        status: "active",
        lastActive: "2025-08-15 10:45",
        createdAt: "2025-01-10"
    },
    {
        id: "V002",
        name: "Jean's Moto Taxi",
        email: "jean@mototaxi.com",
        role: "vendor",
        status: "active",
        lastActive: "2025-08-13 16:20",
        createdAt: "2025-02-20"
    },
    {
        id: "B002",
        name: "Sophie M.",
        email: "sophie@example.com",
        role: "buyer",
        status: "pending",
        lastActive: "2025-08-12 11:30",
        createdAt: "2025-02-15"
    }
];

// Vendors Data
const vendorsData = [
    {
        id: "V001",
        name: "Alice Tailors",
        avatar: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
        services: ["Dressmaking", "Alterations"],
        location: "Douala",
        rating: 4.5,
        status: "active",
        phone: "+237 6 99 11 22 33",
        joined: "2025-01-15",
        lastActive: "2025-08-10",
        earnings: "450,000 XAF"
    },
    {
        id: "V002",
        name: "Jean's Moto Taxi",
        avatar: "https://cdn-icons-png.flaticon.com/512/3075/3075974.png",
        services: ["Transportation"],
        location: "Yaoundé",
        rating: 4.2,
        status: "active",
        phone: "+237 6 77 88 99 00",
        joined: "2025-02-20",
        lastActive: "2025-08-12",
        earnings: "320,000 XAF"
    },
    {
        id: "V003",
        name: "Fatima's Kitchen",
        avatar: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png",
        services: ["Catering", "Home-cooked Meals"],
        location: "Bamenda",
        rating: 4.8,
        status: "active",
        phone: "+237 6 55 44 33 22",
        joined: "2025-03-05",
        lastActive: "2025-08-11",
        earnings: "680,000 XAF"
    },
    {
        id: "V004",
        name: "Emile's Salon",
        avatar: "https://cdn-icons-png.flaticon.com/512/3075/3075973.png",
        services: ["Hair Styling", "Beauty Services"],
        location: "Bafoussam",
        rating: 4.3,
        status: "inactive",
        phone: "+237 6 88 77 66 55",
        joined: "2025-01-30",
        lastActive: "2025-07-25",
        earnings: "290,000 XAF"
    },
    {
        id: "V005",
        name: "Chantal's Snacks",
        avatar: "https://cdn-icons-png.flaticon.com/512/3075/3075975.png",
        services: ["Street Food", "Beverages"],
        location: "Kribi",
        rating: 4.0,
        status: "active",
        phone: "+237 6 22 33 44 55",
        joined: "2025-04-12",
        lastActive: "2025-08-13",
        earnings: "510,000 XAF"
    }
];

// Buyers Data
const buyersData = [
    {
        id: "B001",
        name: "Marcellin N.",
        avatar: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
        purchases: 12,
        location: "Douala",
        trustScore: "A+",
        status: "verified",
        phone: "+237 6 11 22 33 44",
        joined: "2025-01-10",
        lastPurchase: "2025-08-09",
        totalSpent: "240,000 XAF"
    },
    {
        id: "B002",
        name: "Sophie M.",
        avatar: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
        purchases: 8,
        location: "Yaoundé",
        trustScore: "A",
        status: "verified",
        phone: "+237 6 99 88 77 66",
        joined: "2025-02-15",
        lastPurchase: "2025-08-05",
        totalSpent: "180,000 XAF"
    },
    {
        id: "B003",
        name: "Paul K.",
        avatar: "https://cdn-icons-png.flaticon.com/512/3135/3135768.png",
        purchases: 5,
        location: "Bafoussam",
        trustScore: "B+",
        status: "pending",
        phone: "+237 6 44 55 66 77",
        joined: "2025-03-20",
        lastPurchase: "2025-07-28",
        totalSpent: "95,000 XAF"
    },
    {
        id: "B004",
        name: "Amina S.",
        avatar: "https://cdn-icons-png.flaticon.com/512/4140/4140037.png",
        purchases: 15,
        location: "Garoua",
        trustScore: "A+",
        status: "verified",
        phone: "+237 6 33 22 11 00",
        joined: "2025-01-05",
        lastPurchase: "2025-08-12",
        totalSpent: "420,000 XAF"
    },
    {
        id: "B005",
        name: "Richard D.",
        avatar: "https://cdn-icons-png.flaticon.com/512/3135/3135797.png",
        purchases: 3,
        location: "Limbe",
        trustScore: "B",
        status: "verified",
        phone: "+237 6 77 66 55 44",
        joined: "2025-04-18",
        lastPurchase: "2025-07-15",
        totalSpent: "65,000 XAF"
    }
];

// Loans Data
const loansData = {
    active: [
        {
            id: "LN-1001",
            borrower: "Alice N.",
            borrowerId: "V001",
            amount: "50,000 FCFA",
            issued: "2025-07-15",
            due: "2025-10-15",
            status: "active",
            purpose: "Business expansion",
            interestRate: "5%",
            payments: [
                { date: "2025-08-01", amount: "15,000 FCFA" }
            ],
            remaining: "35,000 FCFA"
        },
        {
            id: "LN-1002",
            borrower: "Jean P.",
            borrowerId: "V002",
            amount: "30,000 FCFA",
            issued: "2025-08-01",
            due: "2025-11-01",
            status: "active",
            purpose: "Vehicle maintenance",
            interestRate: "5%",
            payments: [],
            remaining: "30,000 FCFA"
        }
    ],
    completed: [
        {
            id: "LN-0987",
            borrower: "Jean P.",
            borrowerId: "V002",
            amount: "25,000 FCFA",
            issued: "2025-01-10",
            completed: "2025-04-05",
            status: "completed",
            purpose: "Initial equipment",
            interestRate: "5%",
            payments: [
                { date: "2025-02-01", amount: "10,000 FCFA" },
                { date: "2025-03-01", amount: "10,000 FCFA" },
                { date: "2025-04-01", amount: "5,000 FCFA" }
            ],
            totalPaid: "25,000 FCFA"
        },
        {
            id: "LN-0986",
            borrower: "Fatima S.",
            borrowerId: "V003",
            amount: "40,000 FCFA",
            issued: "2025-02-15",
            completed: "2025-05-20",
            status: "completed",
            purpose: "Kitchen equipment",
            interestRate: "5%",
            payments: [
                { date: "2025-03-15", amount: "15,000 FCFA" },
                { date: "2025-04-15", amount: "15,000 FCFA" },
                { date: "2025-05-15", amount: "10,000 FCFA" }
            ],
            totalPaid: "40,000 FCFA"
        }
    ],
    defaulted: [
        {
            id: "LN-0876",
            borrower: "Emile K.",
            borrowerId: "V004",
            amount: "75,000 FCFA",
            issued: "2025-03-20",
            due: "2025-06-20",
            status: "defaulted",
            purpose: "Salon renovation",
            interestRate: "5%",
            overdue: "45 days",
            payments: [
                { date: "2025-04-20", amount: "20,000 FCFA" }
            ],
            remaining: "55,000 FCFA",
            lastContact: "2025-07-10"
        }
    ]
};

// Transactions Data
const transactionsData = [
    {
        id: "TXN-10045",
        date: "2025-08-10",
        time: "14:30",
        user: "Marcellin N.",
        userId: "B001",
        vendor: "Alice Tailors",
        vendorId: "V001",
        type: "payment",
        amount: "+15,000 FCFA",
        method: "MTN Mobile Money",
        status: "completed",
        reference: "PAY-ALC-2025-001"
    },
    {
        id: "TXN-10044",
        date: "2025-08-09",
        time: "11:15",
        user: "Sophie M.",
        userId: "B002",
        vendor: "Jean's Moto Taxi",
        vendorId: "V002",
        type: "payment",
        amount: "+7,500 FCFA",
        method: "Orange Money",
        status: "completed",
        reference: "PAY-JMT-2025-002"
    },
    {
        id: "TXN-10043",
        date: "2025-08-08",
        time: "09:45",
        user: "Alice N.",
        userId: "V001",
        type: "withdrawal",
        amount: "-50,000 FCFA",
        method: "Bank Transfer",
        status: "pending",
        reference: "WDL-ALC-2025-003"
    },
    {
        id: "TXN-10042",
        date: "2025-08-05",
        time: "16:20",
        user: "Fatima S.",
        userId: "V003",
        type: "deposit",
        amount: "+20,000 FCFA",
        method: "Express Union",
        status: "completed",
        reference: "DEP-FAT-2025-004"
    },
    {
        id: "TXN-10041",
        date: "2025-08-04",
        time: "13:10",
        user: "Paul K.",
        userId: "B003",
        vendor: "Fatima's Kitchen",
        vendorId: "V003",
        type: "payment",
        amount: "+12,000 FCFA",
        method: "MTN Mobile Money",
        status: "completed",
        reference: "PAY-FTK-2025-005"
    }
];

// Support Tickets Data
const ticketsData = [
    {
        id: "TKT-1001",
        subject: "Payment not received",
        user: "Alice N. (V001)",
        userId: "V001",
        priority: "high",
        status: "open",
        createdAt: "2025-08-15 09:30",
        lastUpdated: "2025-08-15 09:30",
        messages: [
            {
                sender: "Alice N.",
                message: "I haven't received my payment from yesterday's transaction. The buyer showed me proof but it's not reflecting in my account.",
                timestamp: "2025-08-15 09:30"
            }
        ]
    },
    {
        id: "TKT-1002",
        subject: "Account verification",
        user: "Paul K. (B003)",
        userId: "B003",
        priority: "medium",
        status: "pending",
        createdAt: "2025-08-14 14:15",
        lastUpdated: "2025-08-15 10:45",
        messages: [
            {
                sender: "Paul K.",
                message: "I've submitted all documents for verification but my account is still pending. How long does this usually take?",
                timestamp: "2025-08-14 14:15"
            },
            {
                sender: "Support Agent",
                message: "We're reviewing your documents. This usually takes 1-2 business days. We'll notify you once completed.",
                timestamp: "2025-08-15 10:45"
            }
        ]
    },
    {
        id: "TKT-1003",
        subject: "Loan application question",
        user: "Jean P. (V002)",
        userId: "V002",
        priority: "low",
        status: "resolved",
        createdAt: "2025-08-12 11:20",
        lastUpdated: "2025-08-13 16:30",
        messages: [
            {
                sender: "Jean P.",
                message: "I want to apply for a loan but I'm not sure what documents I need to provide. Can you help?",
                timestamp: "2025-08-12 11:20"
            },
            {
                sender: "Support Agent",
                message: "You'll need your ID, proof of business registration, and 3 months of transaction history. You can upload these in the loan application section.",
                timestamp: "2025-08-12 15:45"
            },
            {
                sender: "Jean P.",
                message: "Thank you! I've submitted everything.",
                timestamp: "2025-08-13 16:30"
            }
        ]
    }
];

// Platform Data
const platformData = {
    totals: {
        vendors: 124,
        buyers: 356,
        activeLoans: 18,
        completedLoans: 42,
        defaultedLoans: 5,
        transactions: 1245,
        platformBalance: "2,450,000 XAF",
        supportTickets: 23
    },
    monthlyMetrics: [
        { month: "Jan", vendors: 15, buyers: 30, transactions: 85, revenue: "350,000 XAF" },
        { month: "Feb", vendors: 28, buyers: 65, transactions: 120, revenue: "420,000 XAF" },
        { month: "Mar", vendors: 42, buyers: 98, transactions: 185, revenue: "510,000 XAF" },
        { month: "Apr", vendors: 60, buyers: 145, transactions: 240, revenue: "680,000 XAF" },
        { month: "May", vendors: 78, buyers: 210, transactions: 320, revenue: "850,000 XAF" },
        { month: "Jun", vendors: 95, buyers: 285, transactions: 450, revenue: "1,120,000 XAF" },
        { month: "Jul", vendors: 112, buyers: 330, transactions: 580, revenue: "1,450,000 XAF" },
        { month: "Aug", vendors: 124, buyers: 356, transactions: 745, revenue: "1,850,000 XAF" }
    ],
    popularServices: [
        { name: "Tailoring", count: 42 },
        { name: "Transportation", count: 38 },
        { name: "Food Services", count: 35 },
        { name: "Hair & Beauty", count: 28 },
        { name: "Electronics Repair", count: 22 }
    ],
    userGrowth: [
        { month: "Jan", users: 45 },
        { month: "Feb", users: 93 },
        { month: "Mar", users: 140 },
        { month: "Apr", users: 205 },
        { month: "May", users: 288 },
        { month: "Jun", users: 380 },
        { month: "Jul", users: 442 },
        { month: "Aug", users: 480 }
    ],
    loanStatus: [
        { status: "Active", count: 18 },
        { status: "Completed", count: 42 },
        { status: "Defaulted", count: 5 }
    ]
};

// Settings Data
const settingsData = {
    platformName: "SolFi",
    defaultCurrency: "XAF",
    interestRate: 5.0,
    passwordStrength: "medium",
    enable2FA: true,
    maintenanceMode: false
};

// Export data for JSON files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        usersData,
        vendorsData,
        buyersData,
        loansData,
        transactionsData,
        ticketsData,
        platformData,
        settingsData
    };
}
    