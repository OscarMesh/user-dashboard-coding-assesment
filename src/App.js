import { Container, Navbar, Row, Col } from "react-bootstrap";
import { FaUsers } from "react-icons/fa";
import Dashboard from "./Dashboard";
import FavoriteList from "./components/FavoriteList";
import "./App.css";

function App() {
  return (
    <div className="app-bg min-vh-100">
      <Navbar expand="lg" className="app-navbar shadow-sm mb-4">
        <Container>
          <Navbar.Brand className="d-flex align-items-center gap-2 fw-bold text-white">
            <FaUsers />
            User Directory
          </Navbar.Brand>
        </Container>
      </Navbar>

      <Container className="pb-5">
        <Row className="g-4">
          <Col lg={8}>
            <Dashboard />
          </Col>
          <Col lg={4}>
            <FavoriteList />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
