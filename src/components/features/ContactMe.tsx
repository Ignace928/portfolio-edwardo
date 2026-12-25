"use client";

import { sendMessage } from "@/app/contact/action_contact";
import { useActionState, useState, useEffect } from "react";
import Phone, { Value } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Mail, Phone as PhoneIcon, MessageSquare, Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export const ContactMe = () => {
  const [state, formAction, isPending] = useActionState(sendMessage, null);
  const [phoneValue, setPhoneValue] = useState<Value>();

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      {/* Nom */}
      <div>
        <label
          htmlFor="nom"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Nom complet
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50" aria-hidden="true" />
          <Input
            id="nom"
            name="nom"
            placeholder="Votre nom"
            className={cn(
              "pl-10",
              state?.detail?.nom && "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
            )}
            aria-invalid={state?.detail?.nom ? "true" : "false"}
            aria-describedby={state?.detail?.nom ? "nom-error" : undefined}
          />
        </div>
        {state?.detail?.nom && (
          <p id="nom-error" className="mt-1.5 text-sm text-destructive flex items-center gap-1" role="alert">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {state.detail.nom}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="mail"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Adresse email
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50" aria-hidden="true" />
          <Input
            id="mail"
            name="mail"
            type="email"
            placeholder="votre@email.com"
            className={cn(
              "pl-10",
              state?.detail?.mail && "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
            )}
            aria-invalid={state?.detail?.mail ? "true" : "false"}
            aria-describedby={state?.detail?.mail ? "mail-error" : undefined}
          />
        </div>
        {state?.detail?.mail && (
          <p id="mail-error" className="mt-1.5 text-sm text-destructive flex items-center gap-1" role="alert">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {state.detail.mail}
          </p>
        )}
      </div>

      {/* Téléphone */}
      <div>
        <label
          htmlFor="phone-input"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Téléphone (optionnel)
        </label>
        <div className="relative">
          <PhoneIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50" aria-hidden="true" />
          <Phone
            id="phone-input"
            international
            defaultCountry="MG"
            value={phoneValue}
            onChange={setPhoneValue}
            className={cn(
              "pl-10 w-full border rounded-md bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
              "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
              state?.detail?.phone
                ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
                : "border-input"
            )}
            aria-invalid={state?.detail?.phone ? "true" : "false"}
            aria-describedby={state?.detail?.phone ? "phone-error" : undefined}
          />
        </div>
        {state?.detail?.phone && (
          <p id="phone-error" className="mt-1.5 text-sm text-destructive flex items-center gap-1" role="alert">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {state.detail.phone}
          </p>
        )}
        <input type="hidden" name="phone" value={phoneValue || ""} />
      </div>

      {/* Objet */}
      <div>
        <label
          htmlFor="objets"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Objet
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/50" aria-hidden="true" />
          <Input
            id="objets"
            name="objets"
            placeholder="Objet de votre message"
            className={cn(
              "pl-10",
              state?.detail?.objets && "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
            )}
            aria-invalid={state?.detail?.objets ? "true" : "false"}
            aria-describedby={state?.detail?.objets ? "objets-error" : undefined}
          />
        </div>
        {state?.detail?.objets && (
          <p id="objets-error" className="mt-1.5 text-sm text-destructive flex items-center gap-1" role="alert">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {state.detail.objets}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Message
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-muted-foreground/50" aria-hidden="true" />
          <Textarea
            id="message"
            name="message"
            placeholder="Décrivez votre projet, votre besoin ou simplement dites bonjour..."
            className={cn(
              "pl-10 min-h-[120px]",
              state?.detail?.message && "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
            )}
            aria-invalid={state?.detail?.message ? "true" : "false"}
            aria-describedby={state?.detail?.message ? "message-error" : undefined}
          />
        </div>
        {state?.detail?.message && (
          <p id="message-error" className="mt-1.5 text-sm text-destructive flex items-center gap-1" role="alert">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {state.detail.message}
          </p>
        )}
      </div>

      {/* Bouton submit */}
      <Button
        type="submit"
        disabled={isPending}
        className="w-full py-3.5 text-base font-medium rounded-xl gap-2"
      >
        {isPending ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            Envoi en cours...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" aria-hidden="true" />
            Envoyer le message
          </>
        )}
      </Button>

      {/* Message succès global */}
      {state?.success && (
        <div
          className="flex items-center gap-2 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 animate-in slide-in-from-bottom-4 duration-300"
          role="status"
          aria-live="polite"
        >
          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
          <p className="text-green-700 dark:text-green-300 font-medium">
            Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.
          </p>
        </div>
      )}

      {/* Message erreur global */}
      {state?.error && !state.detail && (
        <div
          className="flex items-center gap-2 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 animate-in slide-in-from-bottom-4 duration-300"
          role="alert"
          aria-live="assertive"
        >
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
          <p className="text-red-700 dark:text-red-300 font-medium">
            {state.error}
          </p>
        </div>
      )}
    </form>
  );
};