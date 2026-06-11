"use client";
// /home/kba/Documents/Projects/timeline-react-bootstrap/src/app/time1/[id]/page.js
import { useEffect, useState } from "react";
// import data from "@/data/timeline.json";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { Container, Card, Badge } from "react-bootstrap";


export default function TimelineDetail() {
  const params = useParams();
  const id = params.id;

const [event, setEvent] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const load = async () => {
    try {
      const res = await fetch(`/api/timeline/${id}`);
      const result = await res.json();

      if (result.success) {
        setEvent(result.payload);
      } else {
        notFound();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (id) {
    load();
  }
}, [id]);

if (loading) {
  return <Container className="py-5">Loading...</Container>;
}

if (!event) {
  return null;
}

  return (
    <Container className="py-5">
      <div className="mb-3">
        <Link href="/time1" className="btn btn-link">
          ← Back to timeline
        </Link>
      </div>

      <Card>
        <Card.Body>
          <Card.Title>{event.title}</Card.Title>

          <Card.Subtitle className="mb-2 text-muted">
            {new Date(event.date).toLocaleDateString()}
          </Card.Subtitle>

          <Card.Text>{event.overview}</Card.Text>

          <div className="mb-3">
            {event.technologies?.map((t) => (
              <Badge key={t} bg="primary" className="me-1">
                {t}
              </Badge>
            ))}
          </div>

          {event.story && (
            <div className="mb-3">
              <h5>Story</h5>
              <p>{event.story}</p>
            </div>
          )}
          

          {event.highlights && (
            <div className="mb-3">
              <h5>Highlights</h5>
              <ul>
                {event.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}