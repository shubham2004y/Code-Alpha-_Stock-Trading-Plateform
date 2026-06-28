# 📈 Virtual Stock Trading Platform

A full-stack, real-time simulated stock market platform where users can practice trading without financial risk. Built with a **Spring Boot** backend and a beautiful **React + Tailwind CSS** frontend.

## 🚀 Features

- **Virtual Currency:** Every new user receives ₹1,00,000 in virtual cash upon registration.
- **Live Market Simulation:** An automated backend engine updates stock prices every 10 seconds to mimic real-world market volatility.
- **Secure Authentication:** Stateless JWT (JSON Web Token) based authentication with BCrypt password hashing.
- **Portfolio Management:** Buy and sell stocks, track weighted average buy prices, and view real-time Profit & Loss (P&L).
- **Interactive Dashboard:** Beautiful area charts visualizing total portfolio performance over time.
- **Transaction History:** Keep track of every buy and sell order executed.
- **Jaw-Dropping UI:** A modern, premium dark-mode interface built using Tailwind CSS glassmorphism.

## 💻 Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS v3
- Axios (API Client)
- Recharts (Data Visualization)
- Lucide React (Icons)

**Backend:**
- Java 17 / 21
- Spring Boot 3.2.x
- Spring Security (JWT)
- Spring Data JPA (Hibernate)
- MySQL Database
- Maven

## 🛠️ Prerequisites

Before you begin, ensure you have met the following requirements:
- **Java:** JDK 17 or 21 installed.
- **Node.js:** v18+ installed.
- **Database:** A local MySQL server running.

## ⚙️ Local Setup & Installation

### 1. Database Setup
Ensure your MySQL server is running. By default, the application expects the following credentials, but you can change them in `application.properties`:
- **Username:** `root`
- **Password:** `Manish@20`
*(The backend will automatically create the `stock_trading_db` database and all necessary tables when it boots up).*

### 2. Backend Setup
1. Open the `backend` folder in IntelliJ IDEA or your favorite Java IDE.
2. Ensure your Project SDK is set to **Java 17 or 21**.
3. Let Maven download all dependencies.
4. Run `StockTradingPlatformApplication.java`.
5. The backend will start on `http://localhost:8080`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173` (or 5174).

## 📸 Screenshots
*(Add screenshots of your Dashboard, Market, and Login pages here!)*

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
