"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Crosshair, 
  Zap, 
  Target, 
  User, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff,
  LogOut,
  Settings,
  Trophy,
  Gamepad2,
  Flame,
  Copy,
  Check,
  RefreshCw
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface SensitivitySettings {
  geral: number
  miraVermelha: number
  mira2x: number
  mira4x: number
  miraSniper: number
  miraLivre: number
}

interface UserData {
  email: string
  nickname: string
}

export default function FreeFireSensGenerator() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isRegistering, setIsRegistering] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [nickname, setNickname] = useState("")
  const [userData, setUserData] = useState<UserData | null>(null)
  const [sensitivity, setSensitivity] = useState<SensitivitySettings | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      setUserData({ email, nickname: email.split("@")[0] })
      setIsLoggedIn(true)
    }
  }

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password && nickname) {
      setUserData({ email, nickname })
      setIsLoggedIn(true)
      setIsRegistering(false)
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserData(null)
    setSensitivity(null)
    setEmail("")
    setPassword("")
    setNickname("")
  }

  const generateSensitivity = () => {
    setIsGenerating(true)
    setSensitivity(null)
    
    setTimeout(() => {
      const newSensitivity: SensitivitySettings = {
        geral: Math.floor(Math.random() * 51) + 50,
        miraVermelha: Math.floor(Math.random() * 51) + 50,
        mira2x: Math.floor(Math.random() * 41) + 40,
        mira4x: Math.floor(Math.random() * 31) + 30,
        miraSniper: Math.floor(Math.random() * 21) + 20,
        miraLivre: Math.floor(Math.random() * 51) + 50,
      }
      setSensitivity(newSensitivity)
      setIsGenerating(false)
    }, 2000)
  }

  const copyToClipboard = (field: string, value: number) => {
    navigator.clipboard.writeText(value.toString())
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  return (
    <div className="min-h-screen bg-background gaming-grid relative overflow-hidden">
      {/* Animated background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Scan line effect */}
      <div className="fixed inset-0 pointer-events-none scan-effect" />

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-border/50 backdrop-blur-xl bg-background/80">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="relative">
                <Crosshair className="w-10 h-10 text-primary neon-text" />
                <div className="absolute inset-0 bg-primary/20 blur-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-wider text-foreground" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  FF SENS <span className="text-primary neon-text">PRO</span>
                </h1>
                <p className="text-xs text-muted-foreground tracking-widest">GERADOR DE SENSIBILIDADE</p>
              </div>
            </motion.div>

            {isLoggedIn && userData && (
              <motion.div 
                className="flex items-center gap-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>{userData.nickname}</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleLogout}
                  className="text-muted-foreground hover:text-primary hover:bg-primary/10"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </motion.div>
            )}
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <AnimatePresence mode="wait">
            {!isLoggedIn ? (
              <motion.div
                key="auth"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col items-center justify-center min-h-[70vh]"
              >
                {/* Hero Section */}
                <motion.div 
                  className="text-center mb-8"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h2 className="text-4xl md:text-6xl font-bold mb-4" style={{ fontFamily: 'var(--font-orbitron)' }}>
                    DOMINE O <span className="text-primary neon-text">BATALHA</span>
                  </h2>
                  <p className="text-muted-foreground text-lg max-w-md mx-auto">
                    Gere a sensibilidade perfeita para Free Fire e conquiste mais headshots
                  </p>
                </motion.div>

                {/* Auth Card */}
                <Card className="w-full max-w-md bg-card/80 backdrop-blur-xl border-border/50 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
                  
                  <CardHeader className="relative">
                    <CardTitle className="text-2xl text-center" style={{ fontFamily: 'var(--font-orbitron)' }}>
                      {isRegistering ? "CRIAR CONTA" : "ENTRAR"}
                    </CardTitle>
                    <CardDescription className="text-center">
                      {isRegistering 
                        ? "Crie sua conta para gerar sensibilidades" 
                        : "Faça login para acessar o gerador"
                      }
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="relative">
                    <form onSubmit={isRegistering ? handleRegister : handleLogin} className="space-y-4">
                      {isRegistering && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <Input
                              placeholder="Nickname"
                              value={nickname}
                              onChange={(e) => setNickname(e.target.value)}
                              className="pl-10 bg-input border-border/50 focus:border-primary/50 focus:ring-primary/20"
                              required={isRegistering}
                            />
                          </div>
                        </motion.div>
                      )}
                      
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type="email"
                          placeholder="Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 bg-input border-border/50 focus:border-primary/50 focus:ring-primary/20"
                          required
                        />
                      </div>
                      
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Senha"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pl-10 pr-10 bg-input border-border/50 focus:border-primary/50 focus:ring-primary/20"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold tracking-wider neon-glow"
                        style={{ fontFamily: 'var(--font-orbitron)' }}
                      >
                        {isRegistering ? "REGISTRAR" : "ENTRAR"}
                      </Button>
                    </form>
                    
                    <div className="mt-6 text-center">
                      <button
                        onClick={() => setIsRegistering(!isRegistering)}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {isRegistering 
                          ? "Já tem uma conta? Faça login" 
                          : "Não tem conta? Registre-se"
                        }
                      </button>
                    </div>
                  </CardContent>
                </Card>

                {/* Features */}
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 max-w-3xl w-full"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {[
                    { icon: Target, title: "Precisão", desc: "Configurações otimizadas" },
                    { icon: Zap, title: "Velocidade", desc: "Geração instantânea" },
                    { icon: Trophy, title: "Vitórias", desc: "Melhore seu gameplay" },
                  ].map((feature) => (
                    <div 
                      key={feature.title}
                      className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-border/30 backdrop-blur-sm"
                    >
                      <feature.icon className="w-8 h-8 text-primary" />
                      <div>
                        <h3 className="font-semibold">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Dashboard Header */}
                <div className="mb-8">
                  <motion.h2 
                    className="text-3xl md:text-4xl font-bold mb-2"
                    style={{ fontFamily: 'var(--font-orbitron)' }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    BEM-VINDO, <span className="text-primary neon-text">{userData?.nickname?.toUpperCase()}</span>
                  </motion.h2>
                  <p className="text-muted-foreground">Gere sua sensibilidade perfeita para Free Fire</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { icon: Gamepad2, label: "Gerações", value: "∞" },
                    { icon: Flame, label: "Headshots", value: "+50%" },
                    { icon: Target, label: "Precisão", value: "PRO" },
                    { icon: Settings, label: "Configs", value: "ILIMITADAS" },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Card className="bg-card/60 border-border/30 backdrop-blur-sm hover:border-primary/50 transition-colors group">
                        <CardContent className="p-4 flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                            <stat.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                            <p className="font-bold text-lg" style={{ fontFamily: 'var(--font-orbitron)' }}>{stat.value}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Generator Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="bg-card/80 border-border/50 backdrop-blur-xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
                    
                    <CardHeader className="relative text-center">
                      <CardTitle className="text-2xl md:text-3xl" style={{ fontFamily: 'var(--font-orbitron)' }}>
                        GERADOR DE <span className="text-primary neon-text">SENSIBILIDADE</span>
                      </CardTitle>
                      <CardDescription>
                        Clique no botão para gerar configurações otimizadas para sua gameplay
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="relative">
                      <div className="flex justify-center mb-8">
                        <Button
                          onClick={generateSensitivity}
                          disabled={isGenerating}
                          className="relative px-8 py-6 text-lg font-bold tracking-wider bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50 neon-glow"
                          style={{ fontFamily: 'var(--font-orbitron)' }}
                        >
                          {isGenerating ? (
                            <>
                              <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                              GERANDO...
                            </>
                          ) : (
                            <>
                              <Crosshair className="w-5 h-5 mr-2" />
                              GERAR SENSIBILIDADE
                            </>
                          )}
                        </Button>
                      </div>

                      {/* Results */}
                      <AnimatePresence>
                        {sensitivity && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                          >
                            {[
                              { key: "geral", label: "Geral", value: sensitivity.geral, icon: Settings },
                              { key: "miraVermelha", label: "Mira Vermelha", value: sensitivity.miraVermelha, icon: Target },
                              { key: "mira2x", label: "Mira 2x", value: sensitivity.mira2x, icon: Crosshair },
                              { key: "mira4x", label: "Mira 4x", value: sensitivity.mira4x, icon: Crosshair },
                              { key: "miraSniper", label: "Mira Sniper", value: sensitivity.miraSniper, icon: Target },
                              { key: "miraLivre", label: "Mira Livre", value: sensitivity.miraLivre, icon: Crosshair },
                            ].map((item, i) => (
                              <motion.div
                                key={item.key}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                              >
                                <Card className="bg-secondary/50 border-border/30 hover:border-primary/50 transition-all group">
                                  <CardContent className="p-4">
                                    <div className="flex items-center justify-between mb-2">
                                      <div className="flex items-center gap-2">
                                        <item.icon className="w-4 h-4 text-primary" />
                                        <span className="text-sm text-muted-foreground">{item.label}</span>
                                      </div>
                                      <button
                                        onClick={() => copyToClipboard(item.key, item.value)}
                                        className="p-1 rounded hover:bg-primary/20 transition-colors"
                                      >
                                        {copiedField === item.key ? (
                                          <Check className="w-4 h-4 text-green-500" />
                                        ) : (
                                          <Copy className="w-4 h-4 text-muted-foreground" />
                                        )}
                                      </button>
                                    </div>
                                    <div className="text-3xl font-bold text-primary neon-text" style={{ fontFamily: 'var(--font-orbitron)' }}>
                                      {item.value}
                                    </div>
                                    <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
                                      <motion.div
                                        className="h-full bg-gradient-to-r from-primary to-primary/70"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.value}%` }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                      />
                                    </div>
                                  </CardContent>
                                </Card>
                              </motion.div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Tips */}
                      {sensitivity && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8 }}
                          className="mt-8 p-4 rounded-lg bg-primary/10 border border-primary/30"
                        >
                          <h4 className="font-bold mb-2 flex items-center gap-2">
                            <Flame className="w-5 h-5 text-primary" />
                            Dicas PRO
                          </h4>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• Teste as configurações em partidas casuais primeiro</li>
                            <li>• Ajuste valores gradualmente conforme sua preferência</li>
                            <li>• Valores mais baixos = mais precisão, mais altos = mais velocidade</li>
                          </ul>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/30 mt-12 py-6 text-center text-sm text-muted-foreground">
          <p>FF Sens Pro © 2024 - Todos os direitos reservados</p>
          <p className="mt-1 text-xs">Não afiliado à Garena ou Free Fire</p>
        </footer>
      </div>
    </div>
  )
}
