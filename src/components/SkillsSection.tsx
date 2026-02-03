import { FadeIn, StaggerContainer, StaggerItem } from "./animations/AnimatedComponents";
import { motion } from "framer-motion";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 75 },
        { name: "SQL", level: 70 },
        { name: "Excel", level: 80 },
      ],
    },
    {
      title: "Data Analysis Libraries",
      skills: [
        { name: "Pandas", level: 70 },
        { name: "NumPy", level: 65 },
        { name: "Matplotlib / Seaborn", level: 60 },
      ],
    },
    {
      title: "Visualization Tools",
      skills: [
        { name: "Power BI", level: 65 },
        { name: "Excel Charts", level: 75 },
        { name: "Python Visualization", level: 55 },
      ],
    },
    {
      title: "Cloud & Databases",
      skills: [
        { name: "Microsoft Azure", level: 60 },
        { name: "SQL Server", level: 65 },
        { name: "Data Engineering (Lake, ETL)", level: 55 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 bg-secondary/50 relative">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container mx-auto px-6 relative">
        <FadeIn className="text-center mb-16">
          <span className="text-sm font-mono text-primary tracking-wider uppercase">
            Skills & Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Building a strong foundation in data analysis, visualization, and cloud technologies
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 gap-8" staggerDelay={0.15}>
          {skillCategories.map((category) => (
            <StaggerItem key={category.title}>
              <motion.div
                className="p-6 rounded-xl bg-card/80 backdrop-blur border border-border shadow-card"
                whileHover={{ y: -4, boxShadow: "0 12px 40px hsl(222 47% 11% / 0.12)" }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {category.title}
                </h3>

                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-mono">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1,
                            delay: skillIndex * 0.15,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default SkillsSection;
