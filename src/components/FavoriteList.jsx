import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, Button, Badge, ListGroup } from "react-bootstrap";
import { FaHeart, FaTrashAlt } from "react-icons/fa";
import { removeFavorite } from "../features/favoriteSlice";

const FavoriteList = () => {
  const favorites = useSelector((state) => state.favorite.favorites);
  const dispatch = useDispatch();

  return (
    <Card className="border-0 shadow-sm favorites-panel">
      <Card.Header className="bg-white border-0 d-flex align-items-center justify-content-between py-3">
        <span className="d-flex align-items-center gap-2 fw-bold">
          <FaHeart className="text-danger" /> Favorites
        </span>
        <Badge bg="primary" pill>
          {favorites.length}
        </Badge>
      </Card.Header>

      {favorites.length === 0 ? (
        <Card.Body className="text-center text-muted py-5">
          <FaHeart className="fs-3 mb-2 text-secondary opacity-25" />
          <p className="mb-0 small">No favorites yet. Tap the heart on a user.</p>
        </Card.Body>
      ) : (
        <ListGroup variant="flush">
          {favorites.map((user) => (
            <ListGroup.Item
              key={user.id}
              className="d-flex align-items-center justify-content-between"
            >
              <div className="me-2 text-truncate">
                <div className="fw-semibold text-truncate">{user.name}</div>
                <small className="text-muted text-truncate d-block">
                  {user.email}
                </small>
              </div>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => dispatch(removeFavorite(user))}
                aria-label={`Remove ${user.name} from favorites`}
              >
                <FaTrashAlt />
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </Card>
  );
};

export default FavoriteList;
