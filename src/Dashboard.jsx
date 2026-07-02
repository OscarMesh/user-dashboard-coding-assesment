import React, { useEffect, useState } from "react";
import { Row, Col, Form, InputGroup, Spinner, Alert } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import UserCard from "./components/UserCard";

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((users) => {
        setData(users);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  // Debounce the search input so we don't filter on every keystroke.
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  const filteredData = data.filter((user) =>
    user.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()),
  );

  if (isLoading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="text-muted mt-3 mb-0">Loading users…</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="shadow-sm">
        <Alert.Heading>Something went wrong</Alert.Heading>
        <p className="mb-0">{error}</p>
      </Alert>
    );
  }

  return (
    <div>
      <InputGroup className="mb-4 shadow-sm">
        <InputGroup.Text className="bg-white border-end-0 text-muted">
          <FaSearch />
        </InputGroup.Text>
        <Form.Control
          type="text"
          placeholder="Search users by name…"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border-start-0 ps-0"
        />
      </InputGroup>

      {filteredData.length === 0 ? (
        <p className="text-muted text-center py-5">
          No users match “{debouncedSearchTerm}”.
        </p>
      ) : (
        <Row xs={1} md={2} className="g-4">
          {filteredData.map((user) => (
            <Col key={user.id}>
              <UserCard user={user} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default Dashboard;
