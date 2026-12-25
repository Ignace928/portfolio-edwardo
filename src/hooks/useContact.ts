"use client";

import { useState } from "react";
import { ActionState } from "@/core/types";

export function useContact() {
  const [state, setState] = useState<ActionState>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (formData: FormData) => {
    setIsSubmitting(true);
    setState({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        setState({
          success: false,
          error: result.error || "Une erreur est survenue",
          detail: result.detail,
        });
      } else {
        setState({
          success: true,
          message: result.message || "Message envoyé avec succès",
        });
      }
    } catch {
      setState({
        success: false,
        error: "Impossible d'envoyer le message. Veuillez réessayer.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const reset = () => {
    setState({});
  };

  return { state, isSubmitting, submit, reset };
}