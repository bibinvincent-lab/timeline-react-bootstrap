"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Container, Form, Button } from "react-bootstrap";

export default function NewPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    category: "",
    status: "",
    date: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("/api/timeline1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const ct = res.headers.get("content-type") || "";
      let result;
      if (ct.includes("application/json")) result = await res.json();
      else result = { success: res.ok };

      if (result && result.success) {
        router.push("/table1");
      } else {
        alert("Create failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container className="py-5">
      <h2 className="mb-4">New Timeline Item</h2>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Subtitle</Form.Label>
          <Form.Control value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Status</Form.Label>
          <Form.Control value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Date</Form.Label>
          <Form.Control type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </Form.Group>

        <Button type="submit" disabled={submitting}>
          {submitting ? "Creating..." : "Create"}
        </Button>
      </Form>
    </Container>
  );
}
