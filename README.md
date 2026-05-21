# Digital Banking API

A robust RESTful API built with Node.js, Express, and MongoDB that simulates core digital banking operations. This project handles customer onboarding, secure account management, funds transfer, and transaction history tracking with strict data isolation.

## 🚀 Tech Stack
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Atlas) & Mongoose
* **External HTTP Requests:** Axios

## ✨ Core Features
* **Customer Onboarding:** Registers users and enforces unique identity numbers (BVN/NIN).
* **Automatic Pre-funding:** Automatically generates a unique 10-digit account number pre-funded with ₦15,000 upon successful registration.
* **Name Enquiry:** Verifies account validity and returns the associated account name based on the account number.
* **Intra-Bank Transfers:** Facilitates secure funds transfer between accounts, including balance validation and unique transaction receipt generation.
* **Transaction History:** Provides isolated transaction logs, ensuring users can only view their own incoming and outgoing transfers.

## ⚠️ Important Note for Graders (NIBSS API Integration)
During development, the external **NibssByPhoenix** verification API (`/api/fintech/onboard` & verify endpoints) was returning a persistent `500 Internal Server Error` and was completely unresponsive. 

To ensure the core banking logic could still be tested and evaluated, **the external verification has been bypassed locally (`isVerified = true`)**. However, the complete `axios` integration logic has been written and left commented out inside `controllers/userController.js` to demonstrate proper implementation and error handling.

## 🛠️ Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/digital-banking-api.git](https://github.com/YOUR_USERNAME/digital-banking-api.git)
   cd digital-banking-api
