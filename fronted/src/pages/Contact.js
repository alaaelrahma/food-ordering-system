import React, { useState } from "react";
import { api } from "../services/api";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("Please fill in all fields.");
      return;
    }

    setSubmitting(true);
    setStatus("");
    try {
      await api.sendContact({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      setStatus("Message sent! We will get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow border-0 p-4 p-md-5">
            <h1 className="text-center mb-2 fw-bold">Contact Us</h1>
            <p className="text-center text-muted mb-4">
              Questions, feedback, or catering requests — we would love to hear from you.
            </p>

            {status && (
              <div
                className={`alert ${status.includes("sent") ? "alert-success" : "alert-warning"}`}
              >
                {status}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-warning w-100 btn-lg" disabled={submitting}>
                {submitting ? "Sending…" : "Send Message"}
              </button>
            </form>

            <div className="row mt-5 pt-4 border-top text-center g-3">
              <div className="col-md-4">
                <strong>Address</strong>
                <p className="text-muted small mb-0">123 Food Street, Cairo</p>
              </div>
              <div className="col-md-4">
                <strong>Email</strong>
                <p className="text-muted small mb-0">hello@freshbite.com</p>
              </div>
              <div className="col-md-4">
                <strong>Hours</strong>
                <p className="text-muted small mb-0">10:00 – 23:00 daily</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
