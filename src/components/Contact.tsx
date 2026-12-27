import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Clock, Send, Loader2 } from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { track } from "@/lib/track";
import type { City } from "@/data/seo";

type ContactProps = {
  city: City;
  /** Service page the form is on: preselects the type of work. */
  serviceSlug?: string;
};

// Single active channel for quote requests: Formspree (forwards to the company email).
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xdkwzzlz";
const CONTACT_EMAIL = "hn.renovation.fr@gmail.com";

const PROJECT_TYPES = [
  "Peinture intérieure",
  "Peinture extérieure / façade",
  "Enduit / ratissage",
  "Plâtrerie / finitions",
  "Autre",
];

const PROJECT_TYPE_BY_SERVICE: Record<string, string> = {
  "peinture-interieure": PROJECT_TYPES[0],
  "peinture-exterieure": PROJECT_TYPES[1],
  enduit: PROJECT_TYPES[2],
  platrerie: PROJECT_TYPES[3],
};

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  project: "",
  city: "",
  surface: "",
  message: "",
};

type Status = "idle" | "sending" | "success" | "error";

const selectClassName =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm";

const Contact: React.FC<ContactProps> = ({ city, serviceSlug }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ ...EMPTY_FORM, project: PROJECT_TYPE_BY_SERVICE[serviceSlug ?? ""] ?? "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return; // no double submission

    const data = new FormData(e.currentTarget);
    data.append("page", window.location.pathname);
    data.append("_subject", `Demande de devis${formData.project ? ` – ${formData.project}` : ""}`);

    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        track("generate_lead", { page_path: window.location.pathname, project_type: formData.project || "Non précisé" });
        toast({ title: "Message envoyé !", description: "Nous vous recontacterons dans les plus brefs délais." });
        setFormData(EMPTY_FORM);
      } else {
        setStatus("error");
        toast({ title: "Erreur", description: "Impossible d’envoyer le message. Veuillez réessayer." });
      }
    } catch {
      setStatus("error");
      toast({ title: "Erreur", description: "Impossible d’envoyer le message. Veuillez réessayer." });
    }
  };

  const contactInfo = [
    { icon: Phone, title: "Téléphone", content: "06 02 22 80 01", subtitle: "Lun-Ven 8h-18h", href: "tel:+33602228001" },
    { icon: Mail, title: "Email", content: CONTACT_EMAIL, subtitle: "Réponse sous 24h", href: `mailto:${CONTACT_EMAIL}` },
    {
      icon: MapPin,
      title: "Adresse",
      content: "103 rue Saint Ladre",
      subtitle: "59400 Cambrai, France",
      href: "https://maps.google.com/?q=103+rue+saint+ladre,+59400+cambrai",
    },
    { icon: Clock, title: "Horaires", content: "Lundi - Vendredi", subtitle: "8h00 - 18h00" },
  ];

  const isSending = status === "sending";

  return (
    <section id="contact" className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center space-x-2 bg-accent/20 rounded-full px-4 py-2 mb-4 sm:mb-6">
            <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-accent-strong" />
            <span className="text-accent-strong font-medium text-sm sm:text-base">Contactez-Nous</span>
          </div>
          <h2 className="section-title mb-4 sm:mb-6">
            Devis peinture à {city.name} : parlons de votre projet
          </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Intervention à {city.name} ({city.postalCode}) et alentours. Contactez-nous pour un devis gratuit et personnalisé.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            <Card className="shadow-medium border-border/50">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl font-heading text-primary">Demande de Devis</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" aria-busy={isSending}>
                  {/* Honeypot (spam protection, ignored by Formspree when empty) */}
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nom complet *</Label>
                      <Input id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required placeholder="Votre nom" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required placeholder="votre@email.com" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input id="phone" name="phone" type="tel" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="Ex : 06 12 34 56 78" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="project">Type de prestation</Label>
                      <select id="project" name="project" value={formData.project} onChange={handleChange} className={selectClassName}>
                        <option value="">Choisir…</option>
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">Commune ou code postal</Label>
                      <Input id="city" name="city" autoComplete="address-level2" value={formData.city} onChange={handleChange} placeholder={`Ex : ${city.name} (${city.postalCode})`} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="surface">Surface (facultatif)</Label>
                      <Input id="surface" name="surface" inputMode="decimal" value={formData.surface} onChange={handleChange} placeholder="Ex : 40 m²" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Description du projet *</Label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required placeholder="Pièces concernées, état des murs, délais souhaités..." rows={4} aria-describedby="message-hint" />
                    <p id="message-hint" className="text-xs text-muted-foreground">
                      Des photos aident à estimer le chantier : vous pouvez les envoyer à{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-accent-strong">{CONTACT_EMAIL}</a> après votre demande.
                    </p>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Les informations de ce formulaire servent uniquement à traiter votre demande de devis et à vous
                    recontacter. Elles sont transmises par e-mail à HN Rénovation via le service Formspree et ne sont ni
                    vendues ni cédées. Pour y accéder ou les faire supprimer, écrivez à{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} className="underline hover:text-accent-strong">{CONTACT_EMAIL}</a>. En savoir plus :{" "}
                    <Link to="/confidentialite" className="underline hover:text-accent-strong">politique de confidentialité</Link>.
                  </p>

                  <Button type="submit" size="lg" className="w-full sm:w-auto hover-lift px-6 sm:px-8" disabled={isSending}>
                    {isSending ? (
                      <>
                        Envoi en cours… <Loader2 className="ml-2 h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                      </>
                    ) : (
                      <>
                        Envoyer la Demande <Send className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                      </>
                    )}
                  </Button>

                  <div role="status" aria-live="polite" className="text-sm">
                    {status === "success" && (
                      <p className="text-green-700">Merci, votre demande a bien été envoyée. Nous vous recontactons rapidement.</p>
                    )}
                    {status === "error" && (
                      <p className="text-destructive">
                        L’envoi a échoué. Réessayez ou contactez-nous au{" "}
                        <a href="tel:+33602228001" className="underline">06 02 22 80 01</a>.
                      </p>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6 sm:space-y-8">
              <div className="grid gap-4 sm:gap-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  const external = info.href?.startsWith("http");
                  return (
                    <Card key={index} className="hover-lift border-border/50">
                      <CardContent className="flex items-center space-x-4 p-4 sm:p-6">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/20 rounded-full flex items-center justify-center">
                          <IconComponent className="h-5 w-5 sm:h-6 sm:w-6 text-accent-strong" />
                        </div>
                        <div>
                          <h3 className="font-heading font-semibold text-primary text-base sm:text-lg mb-1">{info.title}</h3>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="text-foreground text-sm sm:text-base underline-offset-2 hover:underline hover:text-accent-strong break-all"
                              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            >
                              {info.content}
                            </a>
                          ) : (
                            <p className="text-foreground text-sm sm:text-base">{info.content}</p>
                          )}
                          <p className="text-xs sm:text-sm text-muted-foreground">{info.subtitle}</p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
      <Toaster />
    </section>
  );
};

export default Contact;
