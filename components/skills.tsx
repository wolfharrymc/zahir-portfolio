'use client'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Design',
      skills: ['Web Design', 'UI Design', 'UX Design', 'Brand Design', 'Logo Design', 'Packaging Design'],
    },
    {
      title: 'Digital',
      skills: ['WordPress Design', 'UI/UX Research', 'Responsive Design', 'Prototyping', 'Wireframing'],
    },
    {
      title: 'Creative',
      skills: ['Video Editing', 'Photo Editing', 'Social Media Design', 'Print Design', 'Interior Design'],
    },
  ]

  return (
    <section id="skills" className="max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-32">
      <div className="space-y-12">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground mt-4">
            A comprehensive set of design and creative capabilities
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-card rounded-xl p-8 border border-border hover:border-accent transition-colors">
              <h3 className="text-2xl font-bold text-foreground mb-6">{category.title}</h3>
              <div className="space-y-3">
                {category.skills.map((skill, sidx) => (
                  <div key={sidx} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent"></div>
                    <span className="text-foreground">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
