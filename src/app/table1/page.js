"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Container,
  Table,
  Badge,
  InputGroup,
  Form,
  Button,
  Spinner,
  Modal,
} from "react-bootstrap";

export default function TimePage() {
  const [search, setSearch] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [deletingTitle, setDeletingTitle] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const res = await fetch("/api/timeline1");
        const result = await res.json();

        if (mounted && result.success) {
          setEvents(result.payload);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return [...events]
      .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
      .filter((ev) => {
        const q = search.toLowerCase();

        return (
          ev.title?.toLowerCase().includes(q) ||
          ev.description?.toLowerCase().includes(q) ||
          ev.category?.toLowerCase().includes(q)
        );
      });
  }, [events, search]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

  const promptDelete = (id, title) => {
    setDeletingId(id);
    setDeletingTitle(title || "");
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletingId) return;
    setDeleting(true);
    setShowDeleteModal(false);

    try {
      const res = await fetch(`/api/timeline1/${deletingId}`, {
        method: "DELETE",
      });

      let result;
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        result = await res.json();
      } else {
        result = { success: res.ok };
      }

      if (result && result.success) {
        setEvents((prev) => prev.filter((item) => item.id !== deletingId));
      } else {
        alert("Delete failed");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setDeleting(false);
      setDeletingId(null);
      setDeletingTitle("");
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setDeletingId(null);
    setDeletingTitle("");
  };

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Timeline Management</h1>
        <Link href="/table1/new" className="btn btn-success">
          New
        </Link>
      </div>

      <InputGroup className="mb-4">
        <Form.Control
          placeholder="Search by title, description or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Button
          variant="outline-secondary"
          onClick={() => setSearch("")}
        >
          Clear
        </Button>
      </InputGroup>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table
          striped
          bordered
          hover
          responsive
          className="align-middle"
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Subtitle</th>
              <th>Category</th>
              <th>Status</th>
              <th>Date</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center">
                  No records found
                </td>
              </tr>
            ) : (
              filtered.map((event) => (
                <tr key={event.id}>
                  <td>{event.id}</td>

                  <td>{event.title}</td>

                  <td>{event.subtitle}</td>

                  <td>
                    <Badge bg="secondary">
                      {event.category}
                    </Badge>
                  </td>

                  <td>
                    <Badge
                      bg={
                        event.status === "Completed"
                          ? "success"
                          : "warning"
                      }
                    >
                      {event.status}
                    </Badge>
                  </td>

                  <td>{formatDate(event.date)}</td>

                  <td>{event.description}</td>

<td className="d-flex gap-2">
  <Link
    href={`/table/${event.id}`}
    className="btn btn-primary btn-sm"
  >
    View
  </Link>

  <Link
    href={`/table1/edit/${event.id}`}
    className="btn btn-warning btn-sm"
  >
    Edit
  </Link>

  <Button
    variant="danger"
    size="sm"
    onClick={() => promptDelete(event.id, event.title)}
  >
    Delete
  </Button>
</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}

      <Modal show={showDeleteModal} onHide={handleCancelDelete} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{deletingTitle || deletingId}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCancelDelete}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete} disabled={deleting}>
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}