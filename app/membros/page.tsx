"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { LogOut, Download, Calendar, BookOpen, TrendingUp, Menu, X, ArrowRight } from "lucide-react"
import { getDevotionalsForPlan, getFamilyDevotional, getDayOfYear } from "@/lib/devotionals"

const contentByPlan = {
  essencial: {
    ebooks: [
      {
        title: "Orações de Prosperidade",
        description: "Orações poderosas para abundância e prosperidade financeira através da fé",
        pages: 45,
        category: "Prosperidade",
      },
      {
        title: "Fortalecendo Relacionamentos",
        description: "Princípios bíblicos para relacionamentos saudáveis e duradouros",
        pages: 62,
        category: "Relacionamentos",
      },
      {
        title: "Orações de Cura Interior",
        description: "Orações para cura física, emocional e espiritual",
        pages: 38,
        category: "Cura",
      },
      {
        title: "Vencendo Medos e Ansiedades",
        description: "Supere medos, ansiedades e preocupações com a força da fé",
        pages: 52,
        category: "Vida Pessoal",
      },
      {
        title: "O Poder da Gratidão",
        description: "Práticas diárias de gratidão que transformam sua vida",
        pages: 41,
        category: "Vida Pessoal",
      },
    ],
  },
  premium: {
    ebooks: [
      {
        title: "Orações de Prosperidade",
        description: "Orações poderosas para abundância e prosperidade financeira através da fé",
        pages: 45,
        category: "Prosperidade",
      },
      {
        title: "Fortalecendo Relacionamentos",
        description: "Princípios bíblicos para relacionamentos saudáveis e duradouros",
        pages: 62,
        category: "Relacionamentos",
      },
      {
        title: "Orações de Cura Interior",
        description: "Orações para cura física, emocional e espiritual",
        pages: 38,
        category: "Cura",
      },
      {
        title: "Vencendo Medos e Ansiedades",
        description: "Supere medos, ansiedades e preocupações com a força da fé",
        pages: 52,
        category: "Vida Pessoal",
      },
      {
        title: "O Poder da Gratidão",
        description: "Práticas diárias de gratidão que transformam sua vida",
        pages: 41,
        category: "Vida Pessoal",
      },
      {
        title: "Família Abençoada",
        description: "Orações e ensinamentos para fortalecer os laços familiares",
        pages: 55,
        category: "Relacionamentos",
      },
      {
        title: "Jejum e Oração",
        description: "Guia completo sobre jejum espiritual e seus benefícios",
        pages: 68,
        category: "Vida Espiritual",
      },
      {
        title: "Libertação Espiritual",
        description: "Orações de libertação e proteção espiritual",
        pages: 72,
        category: "Vida Espiritual",
      },
      {
        title: "Propósito de Vida",
        description: "Descubra o plano de Deus para sua vida",
        pages: 58,
        category: "Propósito",
      },
      {
        title: "Guerra Espiritual",
        description: "Estratégias bíblicas para vencer batalhas espirituais",
        pages: 81,
        category: "Vida Espiritual",
      },
    ],
  },
  familia: {
    ebooks: [
      {
        title: "Orações de Prosperidade",
        description: "Orações poderosas para abundância e prosperidade financeira através da fé",
        pages: 45,
        category: "Prosperidade",
      },
      {
        title: "Fortalecendo Relacionamentos",
        description: "Princípios bíblicos para relacionamentos saudáveis e duradouros",
        pages: 62,
        category: "Relacionamentos",
      },
      {
        title: "Orações de Cura Interior",
        description: "Orações para cura física, emocional e espiritual",
        pages: 38,
        category: "Cura",
      },
      {
        title: "Vencendo Medos e Ansiedades",
        description: "Supere medos, ansiedades e preocupações com a força da fé",
        pages: 52,
        category: "Vida Pessoal",
      },
      {
        title: "O Poder da Gratidão",
        description: "Práticas diárias de gratidão que transformam sua vida",
        pages: 41,
        category: "Vida Pessoal",
      },
      {
        title: "Família Abençoada",
        description: "Orações e ensinamentos para fortalecer os laços familiares",
        pages: 55,
        category: "Relacionamentos",
      },
      {
        title: "Jejum e Oração",
        description: "Guia completo sobre jejum espiritual e seus benefícios",
        pages: 68,
        category: "Vida Espiritual",
      },
      {
        title: "Libertação Espiritual",
        description: "Orações de libertação e proteção espiritual",
        pages: 72,
        category: "Vida Espiritual",
      },
      {
        title: "Propósito de Vida",
        description: "Descubra o plano de Deus para sua vida",
        pages: 58,
        category: "Propósito",
      },
      {
        title: "Guerra Espiritual",
        description: "Estratégias bíblicas para vencer batalhas espirituais",
        pages: 81,
        category: "Vida Espiritual",
      },
      {
        title: "Criando Filhos na Fé",
        description: "Guia prático para educar crianças nos caminhos de Deus",
        pages: 95,
        category: "Família",
      },
      {
        title: "Histórias Bíblicas para Crianças",
        description: "Histórias da Bíblia adaptadas para os pequenos",
        pages: 120,
        category: "Infantil",
      },
      {
        title: "Adolescentes e Fé",
        description: "Orientações para guiar adolescentes em sua jornada espiritual",
        pages: 78,
        category: "Adolescentes",
      },
      {
        title: "Culto em Família",
        description: "Como realizar momentos devocionais em família",
        pages: 65,
        category: "Família",
      },
    ],
  },
}

const planNames = {
  essencial: "Plano Essencial",
  premium: "Plano Premium",
  familia: "Plano Família",
}

export default function MembrosPage() {
  const router = useRouter()
  const [user, setUser] = useState<{ email: string; name: string; plan?: string } | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [dailyDevotionals, setDailyDevotionals] = useState<any[]>([])

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    } else {
      const parsedUser = JSON.parse(userData)
      if (!parsedUser.plan) {
        router.push("/escolher-plano")
      } else {
        setUser(parsedUser)
        const plan = parsedUser.plan || "essencial"
        let devotionals = []

        if (plan === "essencial") {
          devotionals = getDevotionalsForPlan(plan, 2)
        } else if (plan === "premium") {
          devotionals = getDevotionalsForPlan(plan, 4)
        } else if (plan === "familia") {
          devotionals = getDevotionalsForPlan(plan, 4)
          // Adiciona um devocional especial em família
          const today = getDayOfYear(new Date())
          devotionals.push(getFamilyDevotional(today))
        }

        setDailyDevotionals(devotionals)
      }
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  if (!user) return null

  const userPlan = user.plan || "essencial"
  const content = contentByPlan[userPlan as keyof typeof contentByPlan] || contentByPlan.essencial
  const planDisplayName = planNames[userPlan as keyof typeof planNames] || "Plano Essencial"

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between">
            <Link href="/membros" className="font-serif text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Palavra<span className="text-secondary">&</span>Vida
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              <Link href="/membros" className="text-sm font-medium text-foreground">
                Início
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:block text-right mr-2">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{planDisplayName}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={handleLogout} className="hidden md:flex" title="Sair">
                <LogOut className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 space-y-3 border-t border-border pt-4">
              <Link href="/membros" className="block text-sm font-medium py-2">
                Início
              </Link>
              <div className="pt-3 border-t border-border">
                <p className="text-sm font-medium mb-1">{user.name}</p>
                <p className="text-xs text-muted-foreground mb-3">{planDisplayName}</p>
                <Button variant="outline" size="sm" onClick={handleLogout} className="w-full bg-transparent">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sair
                </Button>
              </div>
            </div>
          )}
        </nav>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Welcome */}
        <div className="mb-16 sm:mb-20">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-3">
            Olá, {user.name.split(" ")[0]}
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground">Continue sua jornada de crescimento espiritual</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-20">
          <Card className="border-2">
            <CardContent className="p-6">
              <BookOpen className="h-8 w-8 text-primary mb-3" />
              <div className="text-3xl font-bold mb-1">{content.ebooks.length}</div>
              <div className="text-sm text-muted-foreground">Ebooks disponíveis</div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardContent className="p-6">
              <Calendar className="h-8 w-8 text-secondary mb-3" />
              <div className="text-3xl font-bold mb-1">45</div>
              <div className="text-sm text-muted-foreground">Dias seguidos</div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardContent className="p-6">
              <TrendingUp className="h-8 w-8 text-accent mb-3" />
              <div className="text-3xl font-bold mb-1">89%</div>
              <div className="text-sm text-muted-foreground">Progresso</div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardContent className="p-6">
              <div className="text-3xl font-bold mb-1">28</div>
              <div className="text-sm text-muted-foreground">Favoritos</div>
            </CardContent>
          </Card>
        </div>

        {/* Devocionais */}
        <section className="mb-16 sm:mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Devocionais Diários</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dailyDevotionals.map((devotional, index) => (
              <Card key={index} className="border-2 hover:border-primary/50 transition-all cursor-pointer group">
                <CardContent className="p-6 sm:p-8">
                  <div className="text-sm text-muted-foreground mb-3">{devotional.date}</div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {devotional.title}
                  </h3>
                  <div className="text-sm font-medium text-secondary mb-4">{devotional.verse}</div>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{devotional.preview}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Ebooks */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Biblioteca de Ebooks</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.ebooks.map((ebook, index) => (
              <Card key={index} className="border-2 hover:border-primary/30 transition-all group">
                <CardContent className="p-6 sm:p-8">
                  <div className="inline-block px-2.5 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium mb-4">
                    {ebook.category}
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {ebook.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">{ebook.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">{ebook.pages} páginas</div>
                    <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                      <Download className="h-4 w-4" />
                      Baixar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {userPlan === "essencial" && (
          <section className="mt-20">
            <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardContent className="p-8 sm:p-12 text-center">
                <h3 className="font-serif text-3xl sm:text-4xl font-bold mb-4">Desbloqueie o Acesso Completo</h3>
                <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Faça upgrade para o Plano Premium e tenha acesso a mais de 10 ebooks exclusivos, estudos em vídeo e
                  grupo VIP de oração.
                </p>
                <Link href="/#planos">
                  <Button size="lg" className="gap-2">
                    Ver Planos Premium
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-12 mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground text-center">
            © 2026 Palavra & Vida. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}
