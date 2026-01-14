# 💸 Smart Expense Categorizer

A modern full-stack web application to track, categorize, and manage daily expenses in real time. The app automatically classifies expenses into meaningful categories, calculates total spending dynamically, and presents everything through a clean, dark-themed user interface.

---

## 🚀 Features

- Add expenses with amount and description
- Automatic expense categorization (Food, Travel, Shopping, Others)
- Delete individual expenses
- Live total expense calculation
- Real-time UI updates without page reload
- Modern dark-themed UI
- Clean frontend–backend separation
- Simple and beginner-friendly architecture

---

## 🛠️ Tech Stack

### Frontend
- HTML5  
- CSS3  
- JavaScript (Vanilla, DOM manipulation, Fetch API)

### Backend
- Node.js  
- Express.js  

### Architecture
- RESTful APIs  
- Client–Server Model  
- In-memory data storage (no database)

---

## 📂 Project Structure

expense-categorizer/
├── public/
│   ├── index.html      # Frontend UI
│   ├── style.css       # Styling (modern dark theme)
│   └── script.js       # Frontend logic and API calls
├── index.js            # Express backend server
├── package.json
├── package-lock.json
└── README.md

---

## ⚙️ How the Application Works

1. The user enters an expense amount and description.
2. The frontend sends the data to the backend using the Fetch API.
3. The backend categorizes the expense using keyword-based rules.
4. The expense is stored in memory on the server.
5. The backend sends the updated expense list back to the frontend.
6. The frontend dynamically renders the expense list and updates the total amount.
7. The user can delete any expense instantly.

---

## 🧠 Expense Categorization Logic

The application uses rule-based keyword matching:

- Food → swiggy, zomato, pizza
- Travel → uber, ola, bus
- Shopping → amazon, flipkart
- Others → default category

This approach keeps the application fast, simple, and easy to understand.

---

## ▶️ How to Run the Project Locally

1. Clone the repository  
   git clone https://github.com/your-username/expense-categorizer.git

2. Navigate to the project directory  
   cd expense-categorizer

3. Install dependencies  
   npm install

4. Start the server  
   node index.js

5. Open the application in your browser  
   http://localhost:3000

---

## 🧪 Example Usage

Input:  
Amount: 250  
Description: Swiggy biryani  

Output:  
Swiggy biryani — ₹250 (Food)  
Total: ₹250

---

## 📈 What This Project Demonstrates

- Frontend and backend integration
- REST API design (POST and DELETE operations)
- Real-time DOM updates
- State management without a database
- Debugging real-world web development issues
- Clean UI/UX design using pure CSS
- Proper project structuring for scalability

---

## 🔮 Future Enhancements

- LocalStorage or database integration
- Category-wise and monthly analytics
- Charts and visual reports
- User authentication
- Mobile-first responsive improvements

---

## 👤 Author

Pratham Agarwal  
Student | Aspiring Software Development Engineer

---

## 📄 License

This project is open-source and free to use for learning and portfolio purposes.
