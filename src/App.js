import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

// Pages
function About() {
  return <h2>About Page</h2>;
}

function Contact() {
  return <h2>Contact Page</h2>;
}

function Services() {
  return (
    <div>
      <h2>Services Page</h2>
      <p>Here are the services we offer.</p>
    </div>
  );
}

function Home() {
  return (
    <div>
      <h2 className="text-center text-primary">Welcome to the Home Page</h2>

      <p className="text-center">
        <a href="https://react.dev" target="_blank" rel="noreferrer" className="btn btn-info me-2">Go to React Docs</a>
        <a href="/files/guide.pdf" target="_blank" className="btn btn-success me-2">Download Guide (PDF)</a>
        <a href="/files/manual.docx" target="_blank" className="btn btn-warning">Download Manual (DOCX)</a>
      </p>

      <p className="text-center">
        <a href="#section1" className="btn btn-secondary me-2">Jump to Section 1</a>
        <a href="#section2" className="btn btn-secondary">Jump to Section 2</a>
      </p>

      <div style={{ marginTop: "200px" }} id="section1" className="alert alert-info p-3">
        <h3 className="text-center">Section 1</h3>
        <p>This is a specific point in the page.</p>
      </div>

      <div style={{ marginTop: "200px" }} id="section2" className="alert alert-success p-3">
        <h3 className="text-center">Section 2</h3>
        <p>This is the second section of the page.</p>
      </div>
    </div>
  );
}

// App component
export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">My React Lab</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
