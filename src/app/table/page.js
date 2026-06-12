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
} from "react-bootstrap";

export default function TimePage() {
  const [search, setSearch] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <Container className="py-5">
      <h1 className="mb-4">Timeline Management</h1>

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

                  <td>
                    <Link
                      href={`/table/${event.id}`}
                      className="btn btn-primary btn-sm"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}
    </Container>
  );
}