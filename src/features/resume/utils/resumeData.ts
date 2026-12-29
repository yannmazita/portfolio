// src/features/resume/utils/resumeData.ts
import { ResumeEntry } from "../types";

export function resumeData(): ResumeEntry[] {
  return [
    {
      id: "job-1",
      company:
        "Ministère des Finances - Direction Générale des Finances Publiques",
      role: "Inspecteur Programmeur - Responsable d'Exploitation Applicative (GNU/Linux, IBM AIX)",
      period: "Septembre 2026 -- Présent",
      location: "Marseille",
      description: [
        "Maintien en Condition Opérationnelle (MCO) et garantie de la haute disponibilité de 8 applications métiers sur des LPAR GNU/Linux et Unix (IBM AIX).",
        "Gestion des incidents de production, et coordination des interventions avec les équipes de MOE",
      ],
    },
    {
      id: "job-2",
      company:
        "Ministère des Finances - Direction Générale des Finances Publiques",
      role: "Inspecteur Programmeur - Responsable de Service d'Exploitation (Mainframe z/OS)",
      period: "Mai 2024 -- Août 2026",
      location: "Marseille",
      description: [
        "Management d'une équipe de techniciens d'exploitation garantissant la continuité de service de la production.",
        "Planification et déclenchement de flux complexes et de traitements par lots (JCL) via l'ordonnanceur d'entreprise Axway Automator (gestion des fichiers d'E/S, archivages et restaurations).",
        "Supervision opérationnelle, qualification des anomalies d'exécution et routage structuré des incidents (ticketing ITSM type ServiceNow) vers les équipes de qualification ou de développement.",
      ],
    },
    {
      id: "job-3",
      company: "DGFIP - Marseille",
      role: "Contrôleur Programmeur - Site National de Sécurité (DevSecOps)",
      period: "Mai 2023 -- Sept. 2023",
      location: "Marseille",
      description: [
        "Maintenance de la PKI de la première application interne d'échange de fichiers (Escale).",
        "Migration de flux d'accès directs API vers une architecture sécurisée par API Management (APIM).",
        "Analyse réseau, diagnostic et débogage de flux HTTP et de requêtes (Client, APIM, API).",
      ],
    },
    {
      id: "job-4",
      company: "DGFIP - Paris",
      role: "Agent Administratif des FIP - Fiscalité des particuliers",
      period: "Déc 2021 -- Oct. 2022",
      location: "Paris",
      description: [
        "Calcul de l'impôt (assiette), dégrèvements et gestion des contentieux.",
      ],
    },
  ];
}
