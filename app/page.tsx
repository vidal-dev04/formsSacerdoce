"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"

export default function FeedbackForm() {
  const [appartenance, setAppartenance] = useState("")
  const [problemeRencontre, setProblemeRencontre] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    const createStars = () => {
      const starsContainer = document.getElementById("stars")
      if (!starsContainer) return

      starsContainer.innerHTML = ""

      for (let i = 0; i < 80; i++) {
        const star = document.createElement("div")
        star.className = "star"
        star.innerHTML = "✨"
        star.style.position = "absolute"
        star.style.left = Math.random() * 100 + "%"
        star.style.top = Math.random() * 100 + "%"
        star.style.fontSize = Math.random() * 10 + 8 + "px"
        star.style.opacity = Math.random() * 0.8 + 0.2
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`
        star.style.animationDelay = Math.random() * 3 + "s"
        star.style.pointerEvents = "none"
        starsContainer.appendChild(star)
      }
    }

    createStars()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      alert(
        "🎉 Merci pour votre avis ! Votre retour a été enregistré avec succès.\n\nVotre contribution nous aidera à améliorer les prochaines éditions du Congrès Mont Sinaï.",
      )

      setTimeout(() => {
        setIsSubmitted(false)
        setAppartenance("")
        setProblemeRencontre("")
      }, 3000)
    }, 2000)
  }

  return (
    <>
      <style jsx global>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        
        .custom-radio {
          appearance: none;
          width: 20px;
          height: 20px;
          border: 2px solid #fbbf24;
          border-radius: 50%;
          background: transparent;
          position: relative;
          cursor: pointer;
        }
        
        .custom-radio:checked {
          background: #fbbf24;
          border-color: #fbbf24;
        }
        
        .custom-radio:checked::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 8px;
          height: 8px;
          background: #1e293b;
          border-radius: 50%;
        }
      `}</style>

      <div className="min-h-screen bg-slate-800 relative overflow-hidden">
        <div id="stars" className="fixed inset-0 pointer-events-none z-0" />

        <div className="container mx-auto px-4 py-8 relative z-10 max-w-4xl">
          <div className="mb-8 bg-gradient-to-br from-amber-500/20 via-yellow-400/15 to-orange-400/10 backdrop-blur-lg border border-amber-300/30 rounded-2xl shadow-2xl overflow-hidden">
            <div className="text-center py-12 px-6 relative">
              <div className="flex justify-center mb-8">
                <div className="relative p-4 bg-gradient-to-br from-amber-400/10 via-yellow-300/8 to-orange-300/5 backdrop-blur-sm rounded-3xl border border-amber-200/20 shadow-lg">
                  <Image
                    src="/sinai.png"
                    alt="Mont Sinaï"
                    width={300}
                    height={120}
                    className="h-24 w-auto"
                  />
                </div>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <h3 className="text-2xl font-semibold mb-3 text-yellow-300">📝 Formulaire d'Avis des Membres</h3>
                <p className="text-white/90 text-lg">
                  <strong>Thème:</strong> La consécration pour le service
                </p>
                <p className="text-white/80 text-sm mt-2">
                  Apostolat Catholique d'Évangélisation SACERDOCE ROYAL
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-700/80 backdrop-blur-sm rounded-lg shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="nom" className="text-yellow-400 font-semibold text-lg">
                    Nom <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="nom"
                    name="nom"
                    required
                    placeholder="Votre nom de famille"
                    className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-300 focus:border-yellow-400 focus:ring-yellow-400/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prenoms" className="text-yellow-400 font-semibold text-lg">
                    Prénoms <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="prenoms"
                    name="prenoms"
                    required
                    placeholder="Vos prénoms"
                    className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-300 focus:border-yellow-400 focus:ring-yellow-400/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="numero" className="text-yellow-400 font-semibold text-lg">
                  Numéro de téléphone <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="numero"
                  name="numero"
                  type="tel"
                  required
                  placeholder="Votre numéro de téléphone"
                  className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-300 focus:border-yellow-400 focus:ring-yellow-400/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="commission" className="text-yellow-400 font-semibold text-lg">
                  Commission <span className="text-red-400">*</span>
                </Label>
                <Select name="commission" required>
                  <SelectTrigger className="bg-slate-600 border-slate-500 text-white focus:border-yellow-400 focus:ring-yellow-400/20">
                    <SelectValue placeholder="Sélectionnez votre commission" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-600 border-slate-500">
                    <SelectItem value="El Gibhor" className="text-white hover:bg-slate-500">
                      El Gibhor
                    </SelectItem>
                    <SelectItem value="Vaillants Héros" className="text-white hover:bg-slate-500">
                      Vaillants Héros
                    </SelectItem>
                    <SelectItem value="Eden" className="text-white hover:bg-slate-500">
                      Eden
                    </SelectItem>
                    <SelectItem value="Saint Gabriel" className="text-white hover:bg-slate-500">
                      Saint Gabriel
                    </SelectItem>
                    <SelectItem value="Kerubim" className="text-white hover:bg-slate-500">
                      Kerubim
                    </SelectItem>
                    <SelectItem value="Marie de Magdala" className="text-white hover:bg-slate-500">
                      Marie de Magdala
                    </SelectItem>
                    <SelectItem value="Néhémie" className="text-white hover:bg-slate-500">
                      Néhémie
                    </SelectItem>
                    <SelectItem value="Saint François" className="text-white hover:bg-slate-500">
                      Saint François
                    </SelectItem>
                    <SelectItem value="Joseph d'Arimathie" className="text-white hover:bg-slate-500">
                      Joseph d'Arimathie
                    </SelectItem>
                    <SelectItem value="Jean Baptiste" className="text-white hover:bg-slate-500">
                      Jean Baptiste
                    </SelectItem>
                    <SelectItem value="Cœurs unis de Jésus et de Marie" className="text-white hover:bg-slate-500">
                      Cœurs unis de Jésus et de Marie
                    </SelectItem>
                    <SelectItem value="Sainte Thérèse de l'enfant Jésus" className="text-white hover:bg-slate-500">
                      Sainte Thérèse de l'enfant Jésus
                    </SelectItem>
                    <SelectItem value="Timothée" className="text-white hover:bg-slate-500">
                      Timothée
                    </SelectItem>
                    <SelectItem value="Tribu de David" className="text-white hover:bg-slate-500">
                      Tribu de David
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <Label className="text-yellow-400 font-semibold text-lg">
                  J'appartiens à une <span className="text-red-400">*</span>
                </Label>
                <div className="flex gap-8">
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      id="intendance"
                      name="appartenance"
                      value="intendance"
                      checked={appartenance === "intendance"}
                      onChange={(e) => setAppartenance(e.target.value)}
                      className="custom-radio"
                      required
                    />
                    <Label htmlFor="intendance" className="text-white text-lg cursor-pointer">
                      Intendance
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      id="coordination"
                      name="appartenance"
                      value="coordination"
                      checked={appartenance === "coordination"}
                      onChange={(e) => setAppartenance(e.target.value)}
                      className="custom-radio"
                    />
                    <Label htmlFor="coordination" className="text-white text-lg cursor-pointer">
                      Coordination
                    </Label>
                  </div>
                </div>
              </div>

              {/* Conditional Sections */}
              {appartenance === "intendance" && (
                <div className="space-y-2 p-4 bg-slate-600/50 rounded-lg border border-yellow-400/30 animate-in slide-in-from-top-2">
                  <Label htmlFor="intendanceSelect" className="text-yellow-400 font-semibold text-lg">
                    Sélectionnez votre intendance <span className="text-red-400">*</span>
                  </Label>
                  <Select name="intendanceSelect" required>
                    <SelectTrigger className="bg-slate-600 border-slate-500 text-white focus:border-yellow-400 focus:ring-yellow-400/20">
                      <SelectValue placeholder="Sélectionnez votre intendance" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-600 border-slate-500">
                      <SelectItem value="Cocody" className="text-white hover:bg-slate-500">
                        Cocody
                      </SelectItem>
                      <SelectItem value="Abobo" className="text-white hover:bg-slate-500">
                        Abobo
                      </SelectItem>
                      <SelectItem value="Yopougon" className="text-white hover:bg-slate-500">
                        Yopougon
                      </SelectItem>
                      <SelectItem value="Marcory" className="text-white hover:bg-slate-500">
                        Marcory
                      </SelectItem>
                      <SelectItem value="Bingerville" className="text-white hover:bg-slate-500">
                        Bingerville
                      </SelectItem>
                      <SelectItem value="Bassam" className="text-white hover:bg-slate-500">
                        Bassam
                      </SelectItem>
                      <SelectItem value="Yamoussoukro" className="text-white hover:bg-slate-500">
                        Yamoussoukro
                      </SelectItem>
                      <SelectItem value="Guiglo et les villes de l'Ouest" className="text-white hover:bg-slate-500">
                        Guiglo et les villes de l'Ouest
                      </SelectItem>
                      <SelectItem value="Abengourou et les villes de l'Est" className="text-white hover:bg-slate-500">
                        Abengourou et les villes de l'Est
                      </SelectItem>
                      <SelectItem value="Korogho et les villes du Nord" className="text-white hover:bg-slate-500">
                        Korogho et les villes du Nord
                      </SelectItem>
                      <SelectItem value="Bouaké" className="text-white hover:bg-slate-500">
                        Bouaké
                      </SelectItem>
                      <SelectItem value="SanPedro" className="text-white hover:bg-slate-500">
                        SanPedro
                      </SelectItem>
                      <SelectItem value="Agboville" className="text-white hover:bg-slate-500">
                        Agboville
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {appartenance === "coordination" && (
                <div className="space-y-2 p-4 bg-slate-600/50 rounded-lg border border-yellow-400/30 animate-in slide-in-from-top-2">
                  <Label htmlFor="coordinationSelect" className="text-yellow-400 font-semibold text-lg">
                    Sélectionnez votre coordination <span className="text-red-400">*</span>
                  </Label>
                  <Select name="coordinationSelect" required>
                    <SelectTrigger className="bg-slate-600 border-slate-500 text-white focus:border-yellow-400 focus:ring-yellow-400/20">
                      <SelectValue placeholder="Sélectionnez votre coordination" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-600 border-slate-500">
                      <SelectItem value="France et Europe" className="text-white hover:bg-slate-500">
                        France et Europe
                      </SelectItem>
                      <SelectItem value="USA" className="text-white hover:bg-slate-500">
                        USA
                      </SelectItem>
                      <SelectItem value="Canada" className="text-white hover:bg-slate-500">
                        Canada
                      </SelectItem>
                      <SelectItem value="Afrique" className="text-white hover:bg-slate-500">
                        Afrique
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Feedback Sections */}
              <div className="space-y-2">
                <Label htmlFor="avis" className="text-yellow-400 font-semibold text-lg">
                  Votre avis sur le Congrès Mont Sinaï <span className="text-red-400">*</span>
                </Label>
                <Textarea
                  id="avis"
                  name="avis"
                  required
                  placeholder="Partagez votre avis général sur le congrès, l'organisation, les interventions..."
                  className="min-h-[100px] bg-slate-600 border-slate-500 text-white placeholder:text-slate-300 focus:border-yellow-400 focus:ring-yellow-400/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="suggestion" className="text-yellow-400 font-semibold text-lg">
                  Vos suggestions pour l'amélioration
                </Label>
                <Textarea
                  id="suggestion"
                  name="suggestion"
                  placeholder="Quelles sont vos suggestions pour améliorer les prochaines éditions ?"
                  className="min-h-[100px] bg-slate-600 border-slate-500 text-white placeholder:text-slate-300 focus:border-yellow-400 focus:ring-yellow-400/20"
                />
              </div>

              <div className="space-y-4">
                <Label className="text-yellow-400 font-semibold text-lg">
                  Avez-vous rencontré des problèmes pendant le congrès ?
                </Label>
                <div className="flex gap-8">
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      id="problemeOui"
                      name="problemeRencontre"
                      value="oui"
                      checked={problemeRencontre === "oui"}
                      onChange={(e) => setProblemeRencontre(e.target.value)}
                      className="custom-radio"
                    />
                    <Label htmlFor="problemeOui" className="text-white text-lg cursor-pointer">
                      Oui
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      id="problemeNon"
                      name="problemeRencontre"
                      value="non"
                      checked={problemeRencontre === "non"}
                      onChange={(e) => setProblemeRencontre(e.target.value)}
                      className="custom-radio"
                    />
                    <Label htmlFor="problemeNon" className="text-white text-lg cursor-pointer">
                      Non
                    </Label>
                  </div>
                </div>
              </div>

              {problemeRencontre === "oui" && (
                <div className="space-y-2 p-4 bg-red-900/20 rounded-lg border border-red-400/30 animate-in slide-in-from-top-2">
                  <Label htmlFor="problemeDescription" className="text-yellow-400 font-semibold text-lg">
                    Décrivez le(s) problème(s) rencontré(s)
                  </Label>
                  <Textarea
                    id="problemeDescription"
                    name="problemeDescription"
                    placeholder="Décrivez en détail le ou les problèmes que vous avez rencontrés..."
                    className="min-h-[100px] bg-slate-600 border-slate-500 text-white placeholder:text-slate-300 focus:border-yellow-400 focus:ring-yellow-400/20"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="motFin" className="text-yellow-400 font-semibold text-lg">
                  Un mot de fin pour le Congrès Mont Sinaï
                </Label>
                <Textarea
                  id="motFin"
                  name="motFin"
                  placeholder="Votre message final, vos remerciements, vos encouragements..."
                  className="min-h-[100px] bg-slate-600 border-slate-500 text-white placeholder:text-slate-300 focus:border-yellow-400 focus:ring-yellow-400/20"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 border-0"
              >
                {isSubmitting ? (
                  <>⏳ Envoi en cours...</>
                ) : isSubmitted ? (
                  <>✅ Avis envoyé !</>
                ) : (
                  <>✨ Envoyer mon Avis ✨</>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
