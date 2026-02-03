import { FormEvent, useState } from "react";
import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const ContactSection = () => {
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:navrazzbhusal540@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => setIsSending(false), 800);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-muted/30 border-t border-border"
    >
      <motion.div
        className="container mx-auto px-6 max-w-6xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-xs font-mono tracking-[0.3em] text-primary uppercase mb-2">
            Get in touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Let&apos;s Work <span className="text-primary">Together</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            Have a project in mind or want to talk about data? Feel free to
            reach out — I&apos;m open to internships, collaborations, and
            freelance work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Contact form */}
          <motion.div
            className="bg-background rounded-3xl shadow-card border border-border px-6 md:px-8 py-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg md:text-xl font-semibold mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-foreground"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-xl border border-border bg-muted/40 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/60"
                  placeholder="Your name"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-foreground"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-border bg-muted/40 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/60"
                  placeholder="you@example.com"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-foreground"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full rounded-xl border border-border bg-muted/40 px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/60"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSending}
                whileHover={{ scale: isSending ? 1 : 1.03 }}
                whileTap={{ scale: isSending ? 1 : 0.97 }}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium py-2.5 shadow hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed transition"
              >
                {isSending ? "Opening mail app..." : "Send Message"}
                <span aria-hidden>📨</span>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact info cards */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <ContactCard
              icon={<Mail className="w-5 h-5 text-primary" />}
              label="Email"
              value="navrazzbhusal540@gmail.com"
              href="mailto:navrazzbhusal540@gmail.com"
            />
            <ContactCard
              icon={<Linkedin className="w-5 h-5 text-primary" />}
              label="LinkedIn"
              value="linkedin.com/in/navraj-bhusal-45517521b"
              href="https://www.linkedin.com/in/navraj-bhusal-45517521b/"
            />
            <ContactCard
              icon={<Github className="w-5 h-5 text-primary" />}
              label="GitHub"
              value="github.com/navraj32"
              href="https://github.com/navraj32"
            />
            <ContactCard
              icon={<MapPin className="w-5 h-5 text-primary" />}
              label="Location"
              value="Ghorahi, Dang, Nepal"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

type ContactCardProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
};

const ContactCard = ({ icon, label, value, href }: ContactCardProps) => {
  const content = (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          {label}
        </span>
        <span className="text-sm font-medium text-foreground break-all">
          {value}
        </span>
      </div>
    </div>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        whileHover={{ y: -2 }}
        className="block bg-background rounded-2xl border border-border px-5 py-4 shadow-card hover:border-primary/60 transition"
      >
        {content}
      </motion.a>
    );
  }

  return (
    <div className="bg-background rounded-2xl border border-border px-5 py-4 shadow-card">
      {content}
    </div>
  );
};

export default ContactSection;
