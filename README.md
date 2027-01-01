# Modèle de site web

Point de départ pour chaque nouveau site, simple ou WordPress. Les règles de `CLAUDE.md` se chargent quand Claude Code travaille dans ce dossier.

## Commencer un site
1. Sur la page GitHub de ce dépôt, cliquer sur « Use this template » pour créer le dépôt du nouveau site (un dépôt par site).
2. L'ouvrir dans Claude Code.
3. Écrire : « Je veux un site pour… »

## Skills inclus
| Skill | Rôle | Source (version copiée) | Licence |
| --- | --- | --- | --- |
| `frontend-design` | Donner à chaque site un style qui lui est propre | anthropics/skills (719bc4d) | Apache 2.0 |
| `web-design-guidelines` | Vérifier l'accessibilité, les formulaires et la vitesse avant de livrer | vercel-labs/agent-skills (18e8440) | MIT |
| `wordpress-router`, `wp-project-triage`, `wp-block-themes`, `wp-patterns`, `wp-playground`, `blueprint` | Créer un thème WordPress modifiable par l'organisme et l'essayer sans hébergement | WordPress/agent-skills (e6d9f2b) | GPL 2.0 ou plus récente |

Seule modification : dans les skills WordPress, les chemins `skills/…` sont devenus `.claude/skills/…`.
