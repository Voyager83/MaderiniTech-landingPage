import { Card, CardContent } from "@/components/ui/card"
import { Code, Cloud, Lightbulb } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Desenvolvimento Web Full-Stack",
    description:
      "Criação de aplicações web modernas e escaláveis usando as tecnologias mais recentes. Do front-end ao back-end, entrego soluções completas e robustas.",
  },
  {
    icon: Cloud,
    title: "Soluções em Nuvem (Cloud)",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    icon: Lightbulb,
    title: "Consultoria de TI Estratégica",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Meus Serviços</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Soluções tecnológicas completas para impulsionar seu negócio
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
