// src/Sections/Contacts.jsx
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Alert from "../components/Alert";
import { Particles } from "../components/Particles";

const Contact = () => {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  // alert state
  const [alert, setAlert] = useState({ show: false, type: "success", text: "" });
  const showAlert = (type, text) => {
    setAlert({ show: true, type, text });
    setTimeout(() => setAlert((s) => ({ ...s, show: false })), 5000);
  };

  // init EmailJS once
  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (!publicKey) {
      console.error("❌ Missing VITE_EMAILJS_PUBLIC_KEY in .env");
    } else {
      emailjs.init(publicKey);
    }

    console.log("[EmailJS ENV]",
      !!import.meta.env.VITE_EMAILJS_SERVICE_ID,
      !!import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      !!import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
  }, []);

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("❌ EmailJS ENV missing. Check .env & restart dev server.");
      showAlert("danger", "Email service is not configured. Please try again later.");
      return;
    }

    const params = {
      from_name: formData.name,
      reply_to: formData.email,
      message: formData.message,
      to_name: "Mohamed",
    };

    try {
      const res = await emailjs.send(serviceId, templateId, params, publicKey);
      console.log("✅ EmailJS OK:", res?.status, res?.text);
      setFormData({ name: "", email: "", message: "" });
      showAlert("success", "Your message has been sent!");
    } catch (err) {
      console.error("❌ EmailJS error:", {
        status: err?.status,
        text: err?.text,
        body: err
      });

      if (err?.status === 412) {
        showAlert("danger", "Template parameters mismatch or service/template ID is invalid.");
      } else {
        showAlert("danger", "Sending failed. Please try again later.");
      }
    }
  };

  return (
    <section id="contact" className="relative flex items-center c-space section-spacing">
      <Particles
        className="absolute inset-0 -z-50"
        quantity={100}
        ease={80}
        color="#ffffff"
        refresh
      />

      {alert.show && <Alert type={alert.type} text={alert.text} />}

      <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-primary p-5">
        <div className="mb-10 flex w-full flex-col items-start gap-5">
          <h2 className="text-heading">Let's Talk</h2>
          <p className="font-normal text-neutral-400">
            Whether you're looking to build a new website, improve your existing
            platform, or bring a unique project to life, I'm here to help.
          </p>
        </div>

        <form ref={formRef} className="w-full" onSubmit={handleSubmit} noValidate>
          <div className="mb-5">
            <label htmlFor="name" className="feild-label">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="John Doe"
              className="field-input field-input-focus"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-5">
            <label htmlFor="email" className="feild-label">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="john@email.com"
              className="field-input field-input-focus"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-5">
            <label htmlFor="message" className="feild-label">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Share your thoughts..."
              className="field-input field-input-focus"
              autoComplete="off"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="hover-animation w-full cursor-pointer rounded-md bg-radial from-lavender to-royal px-1 py-3 text-lg text-center"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
