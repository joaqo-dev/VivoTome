'use client';

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, User, MessageSquare } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    emailjs
      .send(
        "service_srn3fpa",
        "template_88am4xr",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          time: new Date().toLocaleString(),
        },
        "305lQ1CBdjjfpM4u6"
      )
      .then(
        () => {
          setStatus("✅ Tu mensaje fue enviado con éxito.");
          setFormData({ name: "", email: "", message: "" });
        },
        () => {
          setStatus("❌ Hubo un error, intenta nuevamente.");
        }
      );
  };

  return (
    <section
      id="contacto"
      className="py-20 px-4 md:px-8 lg:px-24 bg-gradient-to-b from-background via-card/30 to-muted/40"
    >
      <div className="container mx-auto max-w-3xl">
        {/* Encabezado */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Contáctanos
          </h2>
          <p className="text-muted-foreground mt-3 text-lg">
            Si tienes dudas, consultas o quieres trabajar con nosotros,
            ¡escríbenos!
          </p>
        </div>

        {/* Formulario */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 bg-background/60 backdrop-blur-sm rounded-2xl shadow-lg p-8 border border-border/40"
        >
          {/* Nombre */}
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              name="name"
              placeholder="Tu nombre"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none text-foreground"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              name="email"
              placeholder="Tu correo electrónico"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none text-foreground"
            />
          </div>

          {/* Mensaje */}
          <div className="relative">
            <MessageSquare className="absolute left-4 top-5 text-muted-foreground" />
            <textarea
              name="message"
              placeholder="Escribe tu mensaje..."
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-background border border-border focus:ring-2 focus:ring-primary focus:outline-none text-foreground"
            />
          </div>

          {/* Botón */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition-all linear shadow-md"
          >
            Enviar mensaje
          </button>

          {/* Estado */}
          {status && (
            <p className="text-center mt-2 text-sm text-muted-foreground">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
