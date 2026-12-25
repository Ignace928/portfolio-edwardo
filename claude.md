# Commandes
- Dev : `pnpm dev`
- Build : `pnpm build`

# Protocole de travail (Recherche -> Plan -> Implémentation)
Pour toute nouvelle fonctionnalité, correction de bug non triviale ou refactoring :

1. **Recherche d'abord (lecture seule)** :
   - Lis les fichiers pertinents et patterns existants avant de proposer quoi que ce soit.
   - Pour toute API ou bibliothèque externe, vérifie la documentation officielle à jour plutôt que de deviner.

2. **Plan avant modification** :
   - Propose un plan clair : fichiers concernés, approche choisie, alternatives écartées et points d'attention.
   - N'édite aucun fichier tant que je n'ai pas validé le plan (sauf si je demande explicitement d'implémenter directement).

3. **Implémentation et vérification** :
   - Applique uniquement ce qui a été validé.
   - Exécute le typecheck et le linter avant de conclure.

# Conventions du projet
- Composants d'animation texte : privilégier `TypingNoStep` dans `src/components/Typing.tsx` pour les phrases uniques.
- Ne pas modifier la structure existante sans accord explicite.
