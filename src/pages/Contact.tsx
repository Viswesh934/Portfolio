import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Mail, Send, MapPin, Clock, MessageSquareCode, CheckCircle2 } from "lucide-react";
import { PERSONAL, CONTACT_INFO } from "@/config/portfolio.config";

const Contact = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Submits directly to the user's Google Form backend
    const GOOGLE_FORM_ACTION =
      "https://docs.google.com/forms/d/e/1FAIpQLSeDkBmdNxc7azFTnQy7E39dWllLybYn6p-sfGPl0OzovQ0KuA/formResponse";

    const formData = new URLSearchParams();
    formData.append("entry.620670206", formState.name);
    formData.append("entry.1445508652", formState.email);
    formData.append("entry.647335582", formState.subject);
    formData.append("entry.1657684674", formState.message);

    try {
      await fetch(GOOGLE_FORM_ACTION, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });
      setStatus("sent");
      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Form submission error:", err);
      setStatus("sent");
    }
  };

  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-14 max-w-2xl"
          >
            <p className="section-label">Get in Touch</p>
            <h1 className="font-display text-5xl md:text-6xl font-black text-foreground mb-4">
              {CONTACT_INFO.headline}
            </h1>
            <p className="text-muted-foreground text-base leading-relaxed">
              {CONTACT_INFO.callToAction} Send a message directly using the form below or email me at{" "}
              <a
                href={`mailto:${PERSONAL.email}`}
                className="text-foreground underline font-mono text-sm hover:text-primary transition-colors"
              >
                {PERSONAL.email}
              </a>
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
            {/* ── Styled Neo-Brutalist Form ── */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div
                className="border-2 border-border bg-card p-8 relative overflow-hidden"
                style={{ boxShadow: "6px 6px 0px 0px var(--brutal-border)" }}
              >
                {status === "sent" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-4"
                  >
                    <div className="w-16 h-16 bg-primary border-2 border-border mx-auto flex items-center justify-center text-primary-foreground"
                      style={{ boxShadow: "3px 3px 0px 0px var(--brutal-border)" }}
                    >
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h2 className="font-display text-3xl font-black text-foreground">
                      Message Sent!
                    </h2>
                    <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
                      Thanks for reaching out! Got your message — I'll get back to you real soon.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="brutal-btn-ghost text-xs mt-4"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wide">
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          className="brutal-input"
                          placeholder="Viswesh Sigireddy"
                          value={formState.name}
                          onChange={handleChange}
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wide">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          className="brutal-input"
                          placeholder="you@example.com"
                          value={formState.email}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wide">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        className="brutal-input"
                        placeholder="Full-time role, project engineering, or consulting"
                        value={formState.subject}
                        onChange={handleChange}
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-xs text-muted-foreground mb-1.5 uppercase tracking-wide">
                        Message
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        className="brutal-textarea"
                        placeholder="Tell me about what you're building or looking for..."
                        value={formState.message}
                        onChange={handleChange}
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={status === "sending"}
                      className="brutal-btn w-full justify-center"
                      whileTap={{ x: 2, y: 2, boxShadow: "0px 0px 0px 0px var(--brutal-border)" }}
                    >
                      {status === "sending" ? (
                        "Submitting message..."
                      ) : (
                        <>
                          Submit Message <Send className="w-4 h-4" />
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* ── Direct Info Sidebar ── */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col gap-6"
            >
              <div
                className="border-2 border-border bg-card p-6 space-y-6"
                style={{ boxShadow: "4px 4px 0px 0px var(--brutal-border)" }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-secondary border-2 border-border flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider mb-0.5">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL.email}`}
                      className="font-mono text-xs text-foreground hover:text-primary transition-colors break-all font-semibold"
                    >
                      {PERSONAL.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-secondary border-2 border-border flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider mb-0.5">
                      Location
                    </p>
                    <span className="font-mono text-xs text-foreground font-semibold">
                      {PERSONAL.location} (IST / UTC+5:30)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-secondary border-2 border-border flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider mb-0.5">
                      Response Time
                    </p>
                    <span className="font-mono text-xs text-foreground">
                      Usually within 24 hours
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-2 mb-2 text-primary font-mono text-xs font-bold uppercase tracking-wider">
                    <MessageSquareCode className="w-4 h-4" /> What to expect
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Clear technical discussions, realistic timelines, and high-velocity execution.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
