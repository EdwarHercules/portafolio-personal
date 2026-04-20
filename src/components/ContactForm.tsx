"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSettings } from "@/hooks/useSettings";
import type { ContactFormData } from "@/types";

interface FormField {
  type: string | null;
  name: keyof ContactFormData;
  label: string;
  placeholder: string;
  value: string;
  tag: 'input' | 'textarea';
}

interface SocialLink {
  href: string;
  icon: string;
  label: string;
}

const DEFAULT_SOCIALS: SocialLink[] = [
  { href: 'mailto:eduarhercules1999@gmail.com', icon: 'fa-solid fa-envelope', label: 'Email' },
  { href: 'https://www.linkedin.com/in/edwar-h%C3%A9rcules-877897270', icon: 'fa-brands fa-linkedin', label: 'LinkedIn' },
  { href: 'https://github.com/EdwarHercules', icon: 'fa-brands fa-github', label: 'GitHub' },
  { href: 'https://instagram.com/edwar.hercules', icon: 'fa-brands fa-instagram', label: 'Instagram' },
  { href: 'https://wa.me/50488564756', icon: 'fa-brands fa-whatsapp', label: 'WhatsApp' },
];

function parseSocials(settings: Record<string, string>): SocialLink[] {
  try {
    if (settings['social_links']) {
      const parsed = JSON.parse(settings['social_links']) as SocialLink[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {}
  return DEFAULT_SOCIALS;
}

export default function ContactForm(): React.JSX.Element {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
    projectIdea: "",
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [isError, setIsError] = useState<boolean>(false);

  const { settings } = useSettings();
  const socials = parseSocials(settings);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage("");
    setIsError(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccessMessage("¡Mensaje enviado! Te responderé a la brevedad.");
        setIsError(false);
        setFormData({
          name: "",
          email: "",
          message: "",
          projectIdea: "",
        });
      } else {
        throw new Error("Failed to submit the form. Please try again.");
      }
    } catch (error) {
      setSuccessMessage("Ocurrió un error al enviar el mensaje. Por favor intenta de nuevo.");
      setIsError(true);
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formFields: FormField[] = [
    { type: "text",     name: "name",        label: "Name",         placeholder: "Your name",                  value: formData.name,        tag: "input"    },
    { type: "email",    name: "email",       label: "Email",        placeholder: "Your email",                 value: formData.email,       tag: "input"    },
    { type: null,       name: "message",     label: "Message",      placeholder: "Your message",               value: formData.message,     tag: "textarea" },
    { type: null,       name: "projectIdea", label: "Project Idea", placeholder: "Describe your project idea", value: formData.projectIdea, tag: "textarea" },
  ];

  return (
    <motion.section
      id="contact"
      className="w-full py-20 px-8 bg-white dark:bg-slate-950"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-4xl font-bold mb-2 text-slate-900 dark:text-white text-center">
        <span className="section-title">Contact Me</span>
      </h2>
      <p className="text-slate-600 dark:text-slate-400 mb-10 text-center mt-6">Hablemos de tu próximo proyecto.</p>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
        {formFields.map((field, index) => (
          <motion.div
            key={field.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <label htmlFor={field.name} className="label-caps block mb-1">{field.label}</label>
            {field.tag === "input" ? (
              <input
                id={field.name}
                type={field.type ?? undefined}
                name={field.name}
                placeholder={field.placeholder}
                value={field.value}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                required
              />
            ) : (
              <textarea
                id={field.name}
                name={field.name}
                placeholder={field.placeholder}
                value={field.value}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors"
                required
              />
            )}
          </motion.div>
        ))}

        <motion.button
          type="submit"
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSubmitting}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          {isSubmitting ? "Enviando..." : "Send Message"}
        </motion.button>

        <AnimatePresence>
          {successMessage && (
            <motion.p
              className={isError ? "text-red-400 mt-4" : "text-emerald-400 mt-4"}
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {successMessage}
            </motion.p>
          )}
        </AnimatePresence>
      </form>

      {/* Contacto */}
      <div className="max-w-2xl mx-auto">
        <h4 className="mt-10 mb-4 text-lg font-semibold text-slate-700 dark:text-slate-300">Cómo contactarme:</h4>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          Envíame un mensaje por mis otras redes si gustas:
        </p>
        <div className="flex flex-wrap gap-6 mt-4">
          {socials.map((social) => (
            <motion.a
              key={social.label}
              className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 text-2xl"
              href={social.href}
              target={social.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={social.label}
              whileHover={{ scale: 1.4, rotate: -10 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <i className={social.icon} />
            </motion.a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
