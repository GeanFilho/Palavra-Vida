"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check, ArrowRight, Sparkles } from "lucide-react"

export default function EscolherPlanoPage() {
  const router = useRouter()
  const [user, setUser] = useState<{ email: string; name: string; plan?: string } | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    } else {
      const parsedUser = JSON.parse(userData)
      setUser(parsedUser)

      // If user already has a plan, redirect to members area
      if (parsedUser.plan) {
        router.push("/membros")
      }
    }
  }, [router])

  const handleSelectPlan = (planName: string) => {
    if (user) {
      const updatedUser = { ...user, plan: planName.toLowerCase() }
      localStorage.setItem("user", JSON.stringify(updatedUser))
      router.push("/membros")
    }
  }

  if (!user) return null

  const plans = [
    {
      name: "Essencial",
      price: "29,90",
      description: "Ideal para começar sua jornada espiritual",
      features: [
        "5 ebooks de orações selecionados",
        "2 devocionais diários inspiradores",
        "Acesso à comunidade de membros",
        "Suporte por email",
      ],
      highlight: false,
    },
    {
      name: "Premium",
      price: "49,90",
      description: "A escolha perfeita para crescimento completo",
      features: [
        "10 ebooks completos ilimitados",
        "4 devocionais personalizados diários",
        "Estudos bíblicos exclusivos",
        "Grupo VIP de oração online",
        "Downloads ilimitados em PDF",
        "Suporte prioritário 24/7",
      ],
      highlight: true,
    },
    {
      name: "Família",
      price: "79,90",
      description: "Perfeito para toda a família crescer junta",
      features: [
        "Tudo do plano Premium incluído",
        "14 ebooks incluindo conteúdo infantil",
        "Até 6 contas familiares",
        "Conteúdo infantil e adolescente",
        "Devocionais em família personalizados",
        "Área kids com histórias bíblicas",
      ],
      highlight: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <Link href="/" className="font-serif text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            Palavra<span className="text-secondary">&</span>Vida
          </Link>
        </nav>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Olá, {user.name}
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground">Escolha o plano ideal para você</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`border-2 transition-all ${
                  plan.highlight ? "border-primary shadow-lg scale-105 relative" : "hover:border-primary/30"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    Mais popular
                  </div>
                )}
                <CardContent className="p-8 sm:p-10">
                  <div className="mb-8">
                    <h3 className="font-serif text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg text-muted-foreground">R$</span>
                      <span className="text-5xl font-bold">{plan.price.split(",")[0]}</span>
                      <span className="text-2xl text-muted-foreground">,{plan.price.split(",")[1]}</span>
                      <span className="text-muted-foreground ml-1">/mês</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => handleSelectPlan(plan.name)}
                    className={`w-full gap-2 ${plan.highlight ? "" : "variant-outline bg-transparent"}`}
                    variant={plan.highlight ? "default" : "outline"}
                  >
                    Escolher {plan.name}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">
              Cancele quando quiser • Acesso imediato • Sem compromisso de longo prazo
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
