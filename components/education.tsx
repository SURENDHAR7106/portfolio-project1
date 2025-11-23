export default function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-foreground/5">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-balance mb-12">
          <span className="text-accent">Education</span>
        </h2>

        <div className="bg-background/50 border border-accent/20 rounded-lg p-8 hover:border-accent/50 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-2xl font-bold text-foreground">B.Tech Information Technology</h3>
              <p className="text-accent font-semibold mt-2">Chennai Institute of Technology</p>
            </div>
            <span className="text-foreground/60 text-lg font-semibold">2024 – 2028</span>
          </div>
          <p className="text-foreground/70">
            Pursuing a Bachelor's degree in Information Technology with focus on full-stack web development, database
            management, and software engineering principles.
          </p>
        </div>
      </div>
    </section>
  )
}
