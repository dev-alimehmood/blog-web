import { motion } from "framer-motion";

const teamMembers = [
  {
    id: 1,
    name: "Ali Mehmood",
    role: "Founder & Full Stack Developer",
    intro:
      "Ali is the creator behind BlogCMS, focused on building scalable content platforms with clean UI, strong backend architecture, and SEO-friendly workflows. He works across frontend, backend, routing, database design, and overall product development.",
    image1:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    image2:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Moeez",
    role: "Owner & Product Vision Lead",
    intro:
      "Moeez drives the vision, direction, and growth of the platform. From feature strategy to business alignment, he ensures BlogCMS is built to serve creators, marketers, and businesses with a practical and modern publishing experience.",
    image1:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
    image2:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Development Team",
    role: "Engineering & Platform Development",
    intro:
      "The engineering effort behind BlogCMS combines modern frontend development, CMS workflows, performance optimization, reusable components, and maintainable backend integrations to create a fast and polished publishing platform.",
    image1:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    image2:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

export default function About() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      {/* top glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute top-40 right-0 h-[320px] w-[320px] rounded-full bg-purple-200/30 blur-3xl" />
        <div className="absolute bottom-20 left-0 h-[280px] w-[280px] rounded-full bg-sky-200/30 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* HERO */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative rounded-[32px] border border-white/60 bg-white/70 backdrop-blur-xl shadow-[0_20px_80px_rgba(15,23,42,0.08)] p-8 md:p-12 lg:p-16 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white to-purple-50/80" />
          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-100/60 blur-3xl" />

          <div className="relative z-10 max-w-4xl">
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700"
            >
              About BlogCMS
            </motion.span>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight"
            >
              Building a smarter way to manage{" "}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                content, blogs, and SEO workflows
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl"
            >
              BlogCMS is designed to simplify modern publishing with a clean
              editorial experience, scalable content management, and a polished
              interface for teams, businesses, and creators. Our goal is to
              combine usability, performance, and strong content workflows into
              one platform that feels professional from the first click.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm">
                <h3 className="text-2xl font-bold text-slate-900">Modern CMS</h3>
                <p className="mt-2 text-slate-600 text-sm leading-6">
                  Built for content creation, editing, publishing, and structured
                  blog management with a modern UX.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm">
                <h3 className="text-2xl font-bold text-slate-900">SEO Focused</h3>
                <p className="mt-2 text-slate-600 text-sm leading-6">
                  Designed to support visibility, backlink strategy, metadata
                  handling, and search-friendly content publishing.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm">
                <h3 className="text-2xl font-bold text-slate-900">Scalable Stack</h3>
                <p className="mt-2 text-slate-600 text-sm leading-6">
                  Developed with modern frontend architecture and a foundation
                  ready for real backend, API, and database integration.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* TEAM / FOUNDERS */}
        <section className="mt-20 lg:mt-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-3xl"
          >
            <span className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-slate-700 shadow-sm">
              Meet the people behind the project
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl font-extrabold text-slate-900">
              The creators, engineers, and vision behind BlogCMS
            </h2>

            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              BlogCMS is shaped by a blend of product thinking, engineering, and
              execution. From platform architecture to interface design and
              publishing workflows, every part of the experience is crafted with
              performance, clarity, and growth in mind.
            </p>
          </motion.div>

          <div className="mt-10 space-y-10">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                custom={index + 1}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 rounded-[28px] border border-slate-200/80 bg-white/80 backdrop-blur-sm shadow-[0_20px_60px_rgba(15,23,42,0.06)] p-5 sm:p-6 lg:p-8"
              >
                {/* Images */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="overflow-hidden rounded-3xl h-[260px] sm:h-[320px] lg:h-[360px]">
                    <img
                      src={member.image1}
                      alt={member.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="overflow-hidden rounded-3xl h-[260px] sm:h-[320px] lg:h-[360px] mt-8">
                    <img
                      src={member.image2}
                      alt={`${member.name} secondary`}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center">
                  <span className="inline-flex w-fit rounded-full bg-slate-100 px-4 py-1.5 text-sm font-semibold text-slate-700">
                    {member.role}
                  </span>

                  <h3 className="mt-5 text-3xl sm:text-4xl font-bold text-slate-900">
                    {member.name}
                  </h3>

                  <p className="mt-5 text-slate-600 text-lg leading-8">
                    {member.intro}
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <h4 className="text-sm font-semibold text-slate-900">
                        Role Focus
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Product building, execution, system planning, and
                        platform development.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <h4 className="text-sm font-semibold text-slate-900">
                        Contribution
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        UI/UX direction, development workflows, content
                        architecture, and long-term platform growth.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* VALUES / WHY THIS PROJECT */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-20 lg:mt-28 rounded-[32px] border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-8 md:p-12 lg:p-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative z-10">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white/90">
              Our mission
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl font-extrabold max-w-3xl leading-tight">
              We want content publishing to feel powerful, structured, and easy
              to manage at scale.
            </h2>

            <p className="mt-5 max-w-3xl text-white/75 text-lg leading-8">
              BlogCMS is more than a UI project — it is a foundation for a
              complete publishing system where creators, teams, and businesses
              can manage blogs, organize content, improve discoverability, and
              build a stronger digital presence with less friction.
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-xl font-bold">Clarity</h3>
                <p className="mt-2 text-white/70 leading-7">
                  Clean interfaces and focused workflows that help teams publish
                  faster without complexity.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-xl font-bold">Performance</h3>
                <p className="mt-2 text-white/70 leading-7">
                  Built with modern frontend patterns and scalable architecture
                  for a smooth user experience.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-xl font-bold">Growth</h3>
                <p className="mt-2 text-white/70 leading-7">
                  Created to support content teams, SEO initiatives, and long-term
                  digital publishing goals.
                </p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}