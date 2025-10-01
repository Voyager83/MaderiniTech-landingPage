import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function AboutSection() {
  return (
    <section id="sobre" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <Avatar className="w-64 h-64 border-4 border-primary/20">
              <AvatarImage src="/caoa.jpeg" />
              <AvatarFallback className="text-4xl bg-primary/10 text-primary">X</AvatarFallback>
            </Avatar>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold">Sobre Mim</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed"> 
              <p>
                Com minha experiência em desenvolvimento web e consultoria de TI, te ajudo a transoformar suas ideias em soluções
              </p>
              <p>
                Minha paixão por tecnologia vai além do código. Acredito em criar experiências que funcionam
                e agregam valor real ao negócio dos meus clientes.
              </p>
              <p>
                Trabalho com as tecnologias  modernas e atendimento presencial na região de Jundiaí - SP. Meu compromisso é entregar soluções práticas que gerem impacto para o seu negócio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
