import { TrendingUp, Cloud, BarChart3, Code } from "lucide-react";
import {
  FadeInLeft,
  StaggerContainer,
  StaggerItem,
  HoverScale,
} from "./animations/AnimatedComponents";
import { motion } from "framer-motion";

const AboutSection = () => {
  const highlights = [
    {
      icon: Code,
      title: "Python & SQL",
      description: "Proficient in data manipulation, analysis, and querying databases",
    },
    {
      icon: Cloud,
      title: "Azure Cloud",
      description: "Experience with Azure services for data storage and processing",
    },
    {
      icon: BarChart3,
      title: "Data Visualization",
      description: "Creating insightful charts and dashboards with Matplotlib & Power BI",
    },
    {
      icon: TrendingUp,
      title: "Data Analysis",
      description: "Transforming raw data into actionable insights using Pandas & NumPy",
    },
  ];

  const skills = [
    "Python",
    "SQL",
    "Azure",
    "Power BI",
    "NumPy",
    "Pandas",
    "Matplotlib",
    "Excel",
  ];

  const bullets = [
    "Strong foundation in data cleaning, EDA, and reporting.",
    "Comfortable working with SQL databases and Excel workflows.",
    "Interested in dashboards, storytelling, and business insights.",
    "Continuously learning analytics + cloud tools (Azure).",
  ];

  // Bullet list animation (from your 2nd snippet)
  const listVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <FadeInLeft className="space-y-6">
            <div className="inline-block">
              <span className="text-sm font-mono text-primary tracking-wider uppercase">
                About Me
              </span>
              <motion.div
                className="h-1 w-12 bg-gradient-to-r from-primary to-transparent mt-2"
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Eager to Turn <span className="text-gradient">Data</span> into{" "}
              <span className="text-gradient">Impact</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm an aspiring data analyst with a passion for uncovering insights
              hidden in data. I combine technical skills with curiosity and a
              commitment to continuous learning.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My journey in data analytics started with a fascination for patterns
              and numbers. I've built a solid foundation in Python, SQL, and cloud
              technologies, and I'm excited to apply these skills to real-world
              business challenges.
            </p>

            {/* ✅ Added: Bullet list (from your 2nd snippet) */}
            <motion.ul
              className="space-y-2 pt-2"
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {bullets.map((item) => (
                <motion.li
                  key={item}
                  variants={itemVariants}
                  className="flex gap-2 text-sm text-muted-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Skill chips */}
            <div className="flex flex-wrap gap-3 pt-4">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 rounded-lg bg-secondary border border-border text-sm font-mono"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{
                    scale: 1.05,
                    borderColor: "hsl(var(--primary))",
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </FadeInLeft>

          {/* Highlights Grid */}
          <StaggerContainer className="grid sm:grid-cols-2 gap-4" staggerDelay={0.1}>
            {highlights.map((item) => (
              <StaggerItem key={item.title}>
                <HoverScale>
                  <div className="p-6 rounded-xl bg-gradient-card border border-border shadow-card h-full">
                    <motion.div
                      className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
                      whileHover={{
                        scale: 1.1,
                        backgroundColor: "hsl(var(--primary) / 0.2)",
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <item.icon className="w-6 h-6 text-primary" />
                    </motion.div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </HoverScale>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
