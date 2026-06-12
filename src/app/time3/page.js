// /home/kba/Documents/Projects/timeline-react-bootstrap/src/app/time2/page.js
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  InputGroup,
  Form,
  Button,
} from "react-bootstrap";
import styles from "./page.module.css";

export default function TimePage() {
  const [search, setSearch] = useState("");
  const [events, setEvents] = useState([]);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
const res = await fetch("/api/timeline2");
const result = await res.json();

if (mounted && result.success) {
  setEvents(result.payload);
}
      } catch (err) {
        console.error(err);
      }
    };

    load();

    return () => (mounted = false);
  }, []);

  const filtered = useMemo(() => {
    return [...events]
      .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
      .filter((ev) => {
        const q = search.toLowerCase();
        return (
          ev.title.toLowerCase().includes(q) ||
          (ev.description || "").toLowerCase().includes(q)
        );
      });
  }, [events, search]);

  const formatDate = (d) => new Date(d).toLocaleDateString();

  return (
    <Container className="py-5">
      <h1 className="mb-4">My Timeline</h1>

      <InputGroup className="mb-4">
        <Form.Control
          placeholder="Search timeline..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button variant="outline-secondary" onClick={() => setSearch("")}>Clear</Button>
      </InputGroup>

      {/* {filtered.map((event) => (
        <Row key={event.id} className="mb-4 align-items-start">
          <Col xs={12} md={3} className="text-md-end text-start mb-2 mb-md-0">
            <div className="text-muted">{formatDate(event.date)}</div>
            <Badge bg="secondary">{event.category}</Badge>
          </Col>

          <Col xs={12} md={9}>
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>
                  <Link href={`/time/${event.id}`}>{event.title}</Link>
                </Card.Title>
                {event.subtitle && (
                  <Card.Subtitle className="mb-2 text-muted">{event.subtitle}</Card.Subtitle>
                )}
                <Card.Text>{event.description}</Card.Text>

                <div>
                  {event.technologies?.map((t) => (
                    <Badge key={t} bg="primary" className="me-1">
                      {t}
                    </Badge>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      ))} */}
      <div className={styles.timelineContainer}>
        <div className={styles.line} />

        {filtered.map((event, index) => (
          <Row key={event.id} className={`${styles.timelineRow} align-items-start`}>
            <Col md={5} className="d-flex">
              {index % 2 === 0 && (
                <Card className={`shadow-sm ${styles.cardWrap}`}>
                  <Card.Body>
                    <Card.Title>
                      <Link href={`/time2/${event.id}`}>{event.title}</Link>
                    </Card.Title>

                    {event.subtitle && (
                      <Card.Subtitle className="mb-2 text-muted">
                        {event.subtitle}
                      </Card.Subtitle>
                    )}

                    <Card.Text>{event.description}</Card.Text>

                    <div>
                      {event.technologies?.map((t) => (
                        <Badge key={t} bg="primary" className="me-1">
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-2 text-muted small">{formatDate(event.date)}</div>
                  </Card.Body>
                </Card>
              )}
            </Col>

            <Col md={2} className={styles.timelineCenter}>
              <div className={styles.timelineDot} />
            </Col>

            <Col md={5} className="d-flex">
              {index % 2 !== 0 && (
                <Card className={`shadow-sm ${styles.cardWrap}`}>
                  <Card.Body>
                    <Card.Title>
                      <Link href={`/time2/${event.id}`}>{event.title}</Link>
                    </Card.Title>

                    {event.subtitle && (
                      <Card.Subtitle className="mb-2 text-muted">
                        {event.subtitle}
                      </Card.Subtitle>
                    )}

                    <Card.Text>{event.description}</Card.Text>

                    <div>
                      {event.technologies?.map((t) => (
                        <Badge key={t} bg="primary" className="me-1">
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-2 text-muted small">{formatDate(event.date)}</div>
                  </Card.Body>
                </Card>
              )}
            </Col>
          </Row>
        ))}
      </div>
    </Container>
  );
}
