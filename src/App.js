import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Header from "./components/Header/Header";
import Footer from "./components/Footer";
import Test from "./components/Test";
import Articles from "./components/Articles";
import SingleArticle from "./components/SingleArticle";
import Login from "./components/Login";
import "./App.scss";

function App() {
  return (
    <div className="App">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/main" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:id" element={<SingleArticle />} />
        {/* <Route path="/admin/*" element={<Test />} /> */}
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
