# How to Run the Project

This project contains three components:

* Blockchain (Hardhat Node) – runs on port 8545
* Backend (Spring Boot) – runs on port 8080
* Frontend (React) – runs on port 3000

Follow the steps below to start each part correctly.

1. Start Hardhat Local Blockchain (port: 8545)

Prerequisites

* Node.js installed
* Hardhat installed inside the blockchain folder

Steps

  1. Open a terminal inside the `blockchain/` folder:
  
     cd blockchain
  
  2. Start the Hardhat local blockchain:
     
     npx hardhat node
  
  4. Leave this terminal open and running.
     It provides accounts & private keys for local development.

2. Start Spring Boot Backend (port: 8080)

Prerequisites

* Java 17+ installed
* Maven/Gradle configured
* IntelliJ IDEA (preferred)

Steps

1. Open the `backend/` folder in IntelliJ or terminal.

2. Run the Spring Boot application:

   Via IntelliJ:

   * Open the project
   * Run the main class:
     `src/main/java/.../Application.java`

   Via Terminal:
   
   mvn spring-boot:run

   or

   ./gradlew bootRun

4. The backend will start on:

http://localhost:8080

The backend should connect to the Hardhat node running on port 8545.


3. Start React Frontend (port: 3000)

Prerequisites

* Node.js & npm installed

Steps

1. Open a new terminal in the `frontend/` folder:

   cd frontend

2. Install dependencies:

   npm install
   
4. Start the React development server:

   npm start

5. Open the frontend in your browser:

http://localhost:3000


Project Start Order (Important)

Start the services in this order:

1️⃣ **Hardhat Node** → `npx hardhat node`
2️⃣ **Spring Boot Backend** → connects to blockchain
3️⃣ **React Frontend** → communicates with backend


