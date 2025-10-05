import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";       // ✅ Header component
import Footer from "./components/Footer";       // ✅ Footer component
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import BookList from "./pages/BookList";
import BookDetails from "./pages/BookDetails";
import AddEditBook from "./pages/AddEditBook";  // ✅ Add/Edit Book page
import Review from "./pages/Review";            // ✅ Review page

function App() {
  return (
    <Router>
      {/* Header */}
      <Header />

      {/* Main content */}
      <main className="container mt-6" style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/add-edit-book" element={<AddEditBook />} />       
          <Route path="/edit-book/:id" element={<AddEditBook />} />  
          <Route path="/review/:id" element={<Review />} />          
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </Router>
  );
}

export default App;
