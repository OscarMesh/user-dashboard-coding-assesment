import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, Button, Collapse } from "react-bootstrap";
import {
  FaEnvelope,
  FaBuilding,
  FaPhone,
  FaGlobe,
  FaMapMarkerAlt,
  FaHeart,
  FaRegHeart,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import { addFavorite, removeFavorite } from "../features/favoriteSlice";

const UserCard = ({ user }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const dispatch = useDispatch();

  const isFavorite = useSelector((state) =>
    state.favorite.favorites.some((favorite) => favorite.id === user.id),
  );

  const toggleFavorite = () => {
    dispatch(isFavorite ? removeFavorite(user) : addFavorite(user));
  };

  return (
    <Card className="h-100 border-0 shadow-sm user-card">
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div className="d-flex align-items-center gap-3">
            <div className="user-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <Card.Title className="mb-0 fs-6 fw-bold">{user.name}</Card.Title>
              <small className="text-muted">@{user.username}</small>
            </div>
          </div>
          <Button
            variant="link"
            className={`p-0 fs-5 ${isFavorite ? "text-danger" : "text-secondary"}`}
            onClick={toggleFavorite}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            {isFavorite ? <FaHeart /> : <FaRegHeart />}
          </Button>
        </div>

        <ul className="list-unstyled small text-muted mb-3">
          <li className="d-flex align-items-center gap-2 mb-1">
            <FaEnvelope className="text-primary" /> {user.email}
          </li>
          <li className="d-flex align-items-center gap-2">
            <FaBuilding className="text-primary" /> {user.company.name}
          </li>
        </ul>

        <Collapse in={isExpanded}>
          <div>
            <ul className="list-unstyled small text-muted border-top pt-3 mb-3">
              <li className="d-flex align-items-center gap-2 mb-1">
                <FaPhone className="text-primary" /> {user.phone}
              </li>
              <li className="d-flex align-items-center gap-2 mb-1">
                <FaGlobe className="text-primary" /> {user.website}
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaMapMarkerAlt className="text-primary" /> {user.address.street},{" "}
                {user.address.city}
              </li>
            </ul>
          </div>
        </Collapse>

        <Button
          variant="outline-primary"
          size="sm"
          className="mt-auto d-flex align-items-center justify-content-center gap-2"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
        >
          {isExpanded ? "Hide Details" : "View Details"}
          {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default UserCard;
