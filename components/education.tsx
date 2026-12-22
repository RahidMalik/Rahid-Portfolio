export default function Education() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">
            <span className="text-accent">Education</span>
          </h2>

          <div className="border-l-2 border-accent pl-6">
            <div className="absolute w-3 h-3 bg-accent rounded-full -left-[7px] mt-1.5" />

            <div>
              <h3 className="text-xl font-semibold text-foreground">
                PMAS-Arid Agriculture University
              </h3>
              <p className="text-accent text-sm">
                Rawalpindi
              </p>
              <p className="text-muted-foreground text-sm">
                ICS (Intermediate) — BISE Rawalpindi Board
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Aug 2021 – May 2023
              </p>
              <p className="text-muted-foreground text-sm mt-3">
                Al-Falah Model Education System, Attock / Pindi Gheb
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
