import { BarChart3, Brain, Database } from "lucide-react";
import { motion } from "framer-motion";

type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: "ml" | "data" | "analysis";
  link?: string; // optional
};

const projects: Project[] = [
  {
    title: "Phone Price Prediction (Machine Learning)",
    description:
      "Built a machine learning model to predict smartphone prices using Python. Cleaned the dataset, engineered features, and trained multiple models for best accuracy using scikit-learn.",
    tags: ["Python", "Pandas", "Scikit-learn", "Machine Learning"],
    icon: "ml",
    link: "https://github.com/navraj32/machine-learning-project",
  },

  {
    title: "Customer Churn Analysis",
    description:
      "Performed churn analysis using exploratory data analysis, feature engineering, and predictive modeling to identify factors influencing customer churn.",
    tags: ["Python", "EDA", "Pandas", "Visualization"],
    icon: "analysis",
    link: "https://github.com/navraj32/Customer-Churn-Analysis",
  },

  {
    title: "Azure Data Pipeline Project",
    description:
      "Implemented a cloud-based data pipeline using Azure Data Lake and ETL workflows. Focused on structured data storage, orchestration, and preparing data for analytics.",
    tags: ["Azure", "Data Engineering", "ETL", "Data Pipelines"],
    icon: "data",
    // no link yet – clean, no button
  },
];

const ProjectsSection = () => {
  const getIcon = (icon: Project["icon"]) => {
    switch (icon) {
      case "ml":
        return (
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Brain className="w-7 h-7 text-primary" />
          </div>
        );
      case "data":
        return (
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Database className="w-7 h-7 text-primary" />
          </div>
        );
      default:
        return (
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <BarChart3 className="w-7 h-7 text-primary" />
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-20 md:py-28 bg-background">
      <motion.div
        className="container mx-auto px-6 max-w-6xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-mono tracking-[0.3em] text-primary uppercase mb-2">
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Things I&apos;ve <span className="text-primary">Built</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto text-sm md:text-base">
            A mix of data projects that highlight my skills in Python, analytics,
            and cloud data engineering.
          </p>
        </div>

        {/* Project Cards Grid with stagger */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 md:gap-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{
                y: -6,
                boxShadow: "0 18px 40px rgba(15,23,42,0.18)",
              }}
              transition={{ duration: 0.2 }}
              className="bg-muted/40 rounded-3xl border border-border shadow-card px-6 md:px-7 py-6 md:py-7 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {getIcon(project.icon)}

                <div>
                  <h3 className="text-lg md:text-xl font-semibold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.03, y: -1 }}
                      className="px-3 py-1 rounded-full bg-background text-xs font-medium text-muted-foreground border border-border/70"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Button or subtle placeholder */}
              <div className="mt-5">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-full rounded-xl bg-primary text-primary-foreground text-sm font-medium py-2.5 gap-2 hover:brightness-110 transition"
                  >
                    View Details <span aria-hidden>↗</span>
                  </a>
                ) : (
                  <div className="text-center text-xs text-muted-foreground italic py-2">
                    More details coming soon.
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          More projects coming soon as I continue learning and building.
        </p>
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
