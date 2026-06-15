"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Form, Button, Container } from "react-bootstrap";

export default function EditPage() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    category: "",
    status: "",
    description: "",
    date: "",
  });

  useEffect(() => {
    if (id) {
      loadData();
    }
  }, [id]);

  const loadData = async () => {
    const res = await fetch(`/api/timeline1/${id}`);
    const result = await res.json();

    if (result.success) {
      setForm(result.payload);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`/api/timeline1/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const result = await res.json();

    if (result.success) {
      router.push("/table1");
    }
  };

  return (
    <Container className="py-5">
      <h2>Edit Timeline</h2>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Subtitle</Form.Label>
          <Form.Control
            value={form.subtitle}
            onChange={(e) =>
              setForm({
                ...form,
                subtitle: e.target.value,
              })
            }
          />
        </Form.Group>
                <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value,
              })
            }
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Status</Form.Label>
          <Form.Control
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value,
              })
            }
          />
        </Form.Group>
                <Form.Group className="mb-3">
          <Form.Label>description</Form.Label>
          <Form.Control
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />
        </Form.Group>
                <Form.Group className="mb-3">
          <Form.Label>Date</Form.Label>
          <Form.Control
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm({
                ...form,
                date: e.target.value,
              })
            }
          />
        </Form.Group>
        <Button type="submit">
          Update
        </Button>
      </Form>
    </Container>
  );
}