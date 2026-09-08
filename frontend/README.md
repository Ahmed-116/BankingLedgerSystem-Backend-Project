# Frontend for Banking System

Yes, I remember. 👍 We’re continuing the **Banking System** project.

### Where we are

**Backend:** ✅ Completed

* Node.js + Express
* MongoDB
* JWT authentication with HTTP-only cookies
* Account management
* Double-entry ledger transactions
* Idempotency handling
* Register / Login / Logout
* Nodemailer registration email

**Frontend:** React — currently being built.

We decided to use **Axios** and the frontend structure was:

```text
frontend/
└── src/
    ├── api/
    │   ├── axios.js
    │   ├── auth.api.js
    │   ├── account.api.js
    │   └── transaction.api.js
    │
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Sidebar.jsx
    │   ├── ProtectedRoute.jsx
    │   └── BalanceCard.jsx
    │
    ├── pages/
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   ├── Dashboard.jsx
    │   ├── Transfer.jsx
    │   └── Transactions.jsx
    │
    ├── context/
    │   └── AuthContext.jsx
    │
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

Your backend routes are:

```text
POST  /api/auth/register
POST  /api/auth/login
POST  /api/auth/logout

POST  /api/account/create
GET   /api/account/get
GET   /api/account/balance/:accountId

POST  /api/transaction/transaction
POST  /api/transaction/initialize-transaction
```

And we had already reached the point where **the Dashboard was visible and the UI was working**. ✅

So let's continue from there rather than starting over.

**Send me your current `Dashboard.jsx` code** (and `App.jsx` too if you've changed it), and I'll continue with the next frontend step.
