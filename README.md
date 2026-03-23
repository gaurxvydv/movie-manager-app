# 🎬 Movie Manager App - ReactJS CRUD Project

**MERN Stack Certification Project**  
**Student:** Gaurav Yadav  
**Course:** MERN Stack Development - SDAC InfoTech (Batch G1)

---

## 📋 Project Overview

A full-featured Movie Management application built with ReactJS that demonstrates complete CRUD (Create, Read, Update, Delete) operations with image upload functionality.

### ✨ Features Implemented

✅ **Display Movie List**
- Movie Poster (thumbnail display)
- Movie Title
- Rating (0-10 scale)
- Genre
- Duration (in minutes)
- Language
- Edit Button
- Delete Button

✅ **Add Movie**
- Form with all required fields
- Image upload with live preview
- Form validation
- Base64 image encoding

✅ **Edit Movie**
- Pre-filled form with existing data
- Option to keep or change poster
- Update functionality
- Visual edit mode indicator

✅ **Delete Movie**
- Confirmation dialog
- Remove from list

✅ **Search Feature (BONUS)**
- Real-time search
- Filter by Title, Genre, or Language
- Instant results

---

## 🚀 How to Run the Project

### Prerequisites
- Node.js installed (v14 or higher)
- npm or yarn package manager

### Installation Steps

1. **Extract the ZIP file**
   ```bash
   unzip movie-manager-app.zip
   cd movie-manager-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually open this URL in your browser

---

## 📁 Project Structure

```
movie-manager-app/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── MovieCard.js      # Individual movie card
│   │   ├── MovieForm.js      # Add/Edit form
│   │   ├── MovieList.js      # Movies grid display
│   │   └── SearchBar.js      # Search functionality
│   ├── App.js                # Main app component
│   ├── App.css              # Styling
│   └── index.js             # Entry point
├── package.json
└── README.md
```

---

## 🛠️ Technologies Used

- **ReactJS** (v18)
- **React Hooks** (useState, useEffect)
- **CSS3** (Responsive design)
- **HTML5**
- **JavaScript (ES6+)**

---

## 💡 Key React Concepts Demonstrated

1. **Functional Components**
2. **State Management** (useState)
3. **Side Effects** (useEffect)
4. **Props & Prop Drilling**
5. **Event Handling**
6. **Conditional Rendering**
7. **Array Methods** (map, filter)
8. **Form Handling** (Controlled Components)
9. **File Upload & Base64 Encoding**
10. **Component Composition**

---

## 📸 Features Breakdown

### 1. Add Movie
- Fill the form on the left sidebar
- Upload poster image (optional)
- See live preview of selected image
- Click "Add Movie" button
- Movie appears in the grid instantly

### 2. Edit Movie
- Click "Edit" button on any movie card
- Form pre-fills with existing data
- Modify any field including poster
- Click "Save Changes" to update
- Click "Cancel Edit" to discard changes

### 3. Delete Movie
- Click "Delete" button on any movie card
- Confirmation dialog appears
- Click OK to remove permanently

### 4. Search Movies
- Use search bar at the top
- Type title, genre, or language
- Results filter in real-time
- Works across all fields

---

## 🎯 Assignment Requirements Met

| Requirement | Status | Notes |
|------------|--------|-------|
| Display Movie List | ✅ | Grid layout with all details |
| Movie Poster Display | ✅ | Thumbnail with fallback icon |
| Add Movie Form | ✅ | All 6 fields + validation |
| Image Upload | ✅ | File input + Base64 encoding |
| Edit Functionality | ✅ | Pre-fill + update logic |
| Delete Functionality | ✅ | With confirmation |
| Search Feature (Bonus) | ✅ | Title, Genre, Language filter |

---

## 📝 Notes

- **Sample Data**: App comes pre-loaded with 3 sample movies for demonstration
- **Image Storage**: Uses Base64 encoding (suitable for small images)
- **Responsive Design**: Works on desktop, tablet, and mobile
- **No Backend Required**: Fully client-side application
- **State Persistence**: Data resets on page refresh (no localStorage/database)

---

## 👨‍💻 Developer

**Gaurav Yadav**  
B.Sc. IT Graduate (2025)  
MERN Stack Developer  

📧 Email: gy156347@gmail.com  
🔗 GitHub: [github.com/gaurxvydv](https://github.com/gaurxvydv)  
💼 LinkedIn: [linkedin.com/in/gaurav-yadav-dev-](https://linkedin.com/in/gaurav-yadav-dev-)

---

## 📜 License

This project is submitted as part of MERN Stack Certification at SDAC InfoTech, Borivali.

---

**Submission Date:** 23 March 2026  
**Course:** MERN Stack Development  
**Institute:** SDAC InfoTech, Borivali (Batch G1)
