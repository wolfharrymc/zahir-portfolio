'use client'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Personal Portfolio Website',
      description: 'A modern portfolio website showcasing design work and professional skills',
      category: 'Web Design',
      tags: ['WordPress', 'UI Design', 'Responsive'],
    },
    {
      id: 2,
      title: 'Business Website',
      description: 'Complete business website design with UI design and web development',
      category: 'Web Development',
      tags: ['UI Design', 'Web Dev', 'Branding'],
    },
    {
      id: 3,
      title: 'Mobile App UI/UX',
      description: 'UI/UX design project including wireframing and interactive prototyping',
      category: 'UX Design',
      tags: ['Wireframing', 'Prototyping', 'Mobile'],
    },
    {
      id: 4,
      title: 'Social Media Branding',
      description: 'Complete social media branding project with logo and brand identity',
      category: 'Brand Design',
      tags: ['Logo Design', 'Branding', 'Social Media'],
    },
    {
      id: 5,
      title: 'Print Design Campaign',
      description: 'Print design campaign including flyers, posters, and business cards',
      category: 'Print Design',
      tags: ['Flyers', 'Posters', 'Business Cards'],
    },
    {
      id: 6,
      title: 'E-commerce Website',
      description: 'E-commerce layout design for AL SHAMS E NOOR with UI design and development',
      category: 'E-commerce',
      tags: ['UI Design', 'Web Dev', 'E-commerce'],
    },
  ]

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-32">
      <div className="space-y-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Featured Projects</h2>
          <p className="text-lg text-muted-foreground mt-4">
            A selection of recent design and development projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:border-accent transition-all hover:shadow-lg"
            >
              <div className="bg-gradient-to-br from-accent/10 to-accent/5 h-48 flex items-center justify-center border-b border-border group-hover:from-accent/20 transition-colors">
                <div className="text-center space-y-2 p-6">
                  <div className="text-3xl font-bold text-accent/60">{project.id}</div>
                  <p className="text-sm text-muted-foreground">{project.category}</p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 rounded-full bg-secondary text-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
