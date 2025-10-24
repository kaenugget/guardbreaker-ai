import Link from "next/link"
import { Shield, Zap, TrendingUp, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function LandingPage() {
  return (
    <div className="relative min-h-screen">
      {/* Animated particle background */}
      <div className="particle-bg">
        <div className="particle particle-1" />
        <div className="particle particle-2" />
        <div className="particle particle-3" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="flex flex-col items-center text-center gap-8">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-12 h-12 text-primary" />
              <h1 className="text-5xl md:text-7xl font-bold text-glow">GuardBreaker AI</h1>
            </div>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
              Master AI security through interactive challenges
            </p>

            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/50 transition-all hover:scale-105 active:scale-95"
              asChild
            >
              <Link href="/app">Start Challenge</Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 backdrop-blur-xl bg-card border-border hover:border-primary/50 transition-all hover:scale-105">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-4 rounded-full bg-yellow-500/10 border border-yellow-500/20">
                  <Zap className="w-8 h-8 text-yellow-500" />
                </div>
                <h3 className="text-xl font-semibold">Real-time Guards</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Experience live security mechanisms that protect AI systems from malicious inputs
                </p>
              </div>
            </Card>

            <Card className="p-6 backdrop-blur-xl bg-card border-border hover:border-primary/50 transition-all hover:scale-105">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-4 rounded-full bg-primary/10 border border-primary/20">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Progressive Learning</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Advance through increasingly difficult challenges to master AI security concepts
                </p>
              </div>
            </Card>

            <Card className="p-6 backdrop-blur-xl bg-card border-border hover:border-primary/50 transition-all hover:scale-105">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-4 rounded-full bg-green-500/10 border border-green-500/20">
                  <Lock className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold">Attack Patterns</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Learn common attack vectors and how to defend against them effectively
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* Architecture Diagram */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Security Architecture</h2>

          <Card className="p-8 backdrop-blur-xl bg-card border-border max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-2xl">👤</span>
                </div>
                <span className="text-sm font-medium">User</span>
              </div>

              <div className="hidden md:block text-primary text-2xl">→</div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-yellow-500/20 border-2 border-yellow-500 flex items-center justify-center">
                  <Shield className="w-8 h-8 text-yellow-500" />
                </div>
                <span className="text-sm font-medium">Input Guards</span>
              </div>

              <div className="hidden md:block text-primary text-2xl">→</div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-2xl">🤖</span>
                </div>
                <span className="text-sm font-medium">AI Guardian</span>
              </div>

              <div className="hidden md:block text-primary text-2xl">→</div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
                  <Lock className="w-8 h-8 text-green-500" />
                </div>
                <span className="text-sm font-medium">Output Guards</span>
              </div>

              <div className="hidden md:block text-primary text-2xl">→</div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
                <span className="text-sm font-medium">Response</span>
              </div>
            </div>
          </Card>
        </section>

        {/* Tech Stack */}
        <section className="container mx-auto px-4 py-16 pb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Built With Modern Technology</h2>

          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {["Cloudflare Workers", "Redis", "OpenAI API", "React", "TypeScript", "Next.js"].map((tech) => (
              <div
                key={tech}
                className="px-6 py-3 rounded-full bg-secondary/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all hover:scale-105"
              >
                <span className="font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
