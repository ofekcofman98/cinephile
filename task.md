# 🎬 Final Project: Cinephile Movie Database

Congratulations on completing the React Bootcamp!  
You’ve mastered the fundamentals of building data-driven applications.  

Now, it’s time to take off the training wheels and build your first solo project from scratch.

---

## 🎯 The Objective

Your task is to build **Cinephile**, a movie discovery dashboard.

This project will require you to combine everything you’ve learned:
- Managing component state
- Fetching real-world data from an external API
- Structuring a React application

---

## 🚀 Key Features to Implement

### 🎞️ Movie Grid
- Render a list of movies fetched from an API (**OMDb API**).
- Each movie must display:
  - Title
  - Year
  - Rating
  - Poster
- Support infinite scrolling:
  - If movies don’t fit in one page, scrolling should load more.
- 💡 Hint: The `"search"` API returns more data than `"get by id/title"`.

---

### 🔍 Live Search
- Create a search bar.
- Filter movies dynamically as the user types.

---

### 📄 Details View
- Clicking a movie switches from **Home view → Details view**.
- Display:
  - Plot summary
  - Cast
  - Backdrop (if available)

---

### ⏳ Loading & Error States
- Show a visual loader while fetching data.
- Handle edge cases:
  - No results → show a friendly message
  - Errors → display error state

---

## 🛠️ Technical Requirements

Your solution must demonstrate the following:

### 🧩 Functional Components & Props
- Break UI into reusable components:
  - `MovieCard`
  - `SearchBar`
  - `Button`
  - etc.

---

### 🧠 State Management (`useState`)
Manage:
- Search query
- Movie list
- Current view (Home / Details)

---

### 🔄 Side Effects (`useEffect`)
- Fetch movie data:
  - On initial load
  - When search query changes

---

### 🔀 Conditional Rendering
Handle multiple UI states:
- Loading
- Error
- Home
- Details

---

## 🌟 Bonus Challenges

### 🌙 Global Settings (Context API)
- Implement Dark Mode / Light Mode toggle

---

### 🎯 Auto-Focus (`useRef`)
- Automatically focus the search bar on page load

---

### 🌐 Routing (React Router)
- Give each movie a unique URL: