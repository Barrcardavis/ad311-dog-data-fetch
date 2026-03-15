# Dog Data Fetcher  
AD311 – Fetching Dog Data with JavaScript  
Author: David Davis  

## 📌 Overview
This project demonstrates how to use the Fetch API in JavaScript to retrieve data from a public REST API.  
The application loads a list of dog breeds, displays them on the page, and allows the user to click a breed to view detailed information. It also fetches and displays a random dog fact.

This assignment fulfills Parts 1–5 of the “Fetching Dog Data with JavaScript” Canvas requirements.

---

## 🚀 Features
- Fetch and display all dog breeds  
- Error handling for failed network requests  
- Click a breed to load detailed information  
- Fetch and display a random dog fact  
- Clean, modular JavaScript  
- Fully client‑side (no backend required)

---

## 📂 Project Structure
/project-folder
│── index.html
│── script.js
│── README.md


---

## 🛠 How to Run
1. Download or clone the repository  
2. Open `index.html` in any modern browser  
3. Open DevTools → Console to view API responses (optional)  
4. Click any breed in the list to load details  

No server required — this runs entirely in the browser.

---

## 🌐 API Endpoints Used
All data comes from the **Dog API**:  
https://dogapi.dog/

### Endpoints:
- `GET /api/v2/breeds` – list of all breeds  
- `GET /api/v2/breeds/{id}` – detailed breed information  
- `GET /api/v2/facts` – random dog fact  

---

## 🧪 Test Cases

### ✅ Normal Test Cases
1. **Page loads successfully**  
   - Breed list appears  
   - No errors shown  

2. **Click a breed**  
   - Details load in the details panel  

3. **Dog fact loads**  
   - A fact appears under “Dog Fact”

---

### ⚠️ Edge Test Cases
1. **Simulate offline mode**  
   - Turn off Wi‑Fi  
   - Reload page  
   - Error message appears: “Error fetching breeds…”

2. **API returns invalid ID**  
   - Manually call `getBreedDetails("bad-id")` in console  
   - Error message appears in details panel  

3. **Slow network throttling**  
   - DevTools → Network → Slow 3G  
   - Page still loads, but slower  
   - No crashes  

---

## 🎥 Video Demonstration Requirements
Your video should show:

- The page loading  
- Breed list appearing  
- Clicking a breed to show details  
- Dog fact loading  
- 3 normal test cases  
- 3 edge cases  
- Console output (optional but recommended)

Upload the video to YouTube (unlisted is fine) and submit the link in Canvas.

---

## ✔ Summary
This project demonstrates practical use of the Fetch API, JSON handling, DOM manipulation, and error management. It fulfills all assignment requirements and provides a clean, interactive interface for exploring dog data.

