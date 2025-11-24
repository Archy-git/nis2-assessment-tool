export interface Question {
  id: string;
  module: string;
  question: string;
  type: "text" | "number" | "boolean" | "select";
  options?: string[];
  nis2_reference: string;
  conditional?: { dependsOn: string; value: any };
}

export const questions: Question[] = [

  {
    "id": "nis2_scope_001",
    "module": "A",
    "question": "Which category of entity does your organization fall under based on NIS2 Annex I (High Criticality) or Annex II (Other Critical Sectors)?",
    "type": "select",
    "options": ["Essential Entity (Annex I + Size Cap)", "Important Entity (Annex II + Size Cap)", "Not in Scope"],
    "nis2_reference": "Art. 3, Annex I, Annex II"
  },
  {
    "id": "nis2_scope_002",
    "module": "A",
    "question": "Has the organization formally registered with the national competent authority, providing name, address, and contact details?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 3(3), Art. 3(4)"
  },
  {
    "id": "nis2_scope_003",
    "module": "A",
    "question": "If your organization is a DNS provider, TLD registry, or Cloud provider with its main establishment outside the EU, have you designated a legal representative in the Union?",
    "type": "select",
    "options": ["Yes", "No", "Not Applicable (EU-based)"],
    "nis2_reference": "Art. 26(3)"
  },
  {
    "id": "nis2_gov_001",
    "module": "B",
    "question": "Has the management body (Board/C-Suite) formally approved the cybersecurity risk-management measures and methodology?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 20(1)"
  },
  {
    "id": "nis2_gov_002",
    "module": "B",
    "question": "Do members of the management body undergo regular, documented training to gain sufficient knowledge and skills to assess cybersecurity risks?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 20(2)"
  },
  {
    "id": "nis2_gov_003",
    "module": "B",
    "question": "Does the organization have a documented policy acknowledging that the management body can be held personally liable for non-compliance with risk management duties?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 20(1), Art. 32(6)"
  },
  {
    "id": "nis2_risk_001",
    "module": "C",
    "question": "Do you have a comprehensive 'Information System Security' policy and a formal 'Risk Analysis' framework in place?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(a)"
  },
  {
    "id": "nis2_risk_002",
    "module": "C",
    "question": "Does your risk assessment use an 'all-hazards' approach, accounting for non-cyber threats (power outages, fire, floods) that could impact information systems?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)"
  },
  {
    "id": "nis2_risk_003",
    "module": "C",
    "question": "Do you maintain a complete and updated inventory of all digital assets (hardware, software, network) to support risk analysis?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(a)"
  },
  {
    "id": "nis2_inc_001",
    "module": "C",
    "question": "Is there a documented Incident Handling procedure defining detection, analysis, containment, and response?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(b)"
  },
  {
    "id": "nis2_bcp_001",
    "module": "C",
    "question": "Do you have Business Continuity (BCP) and Disaster Recovery (DR) plans specifically addressing cyber incidents (e.g., ransomware recovery)?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(c)"
  },
  {
    "id": "nis2_bcp_002",
    "module": "C",
    "question": "Are backups performed regularly, verified, and isolated (offline/immutable) to prevent encryption during attacks?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(c)"
  },
  {
    "id": "nis2_crisis_001",
    "module": "C",
    "question": "Is there a dedicated Crisis Management function to ensure continuity of critical services during a major disruption?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(c)"
  },
  {
    "id": "nis2_dev_001",
    "module": "C",
    "question": "Are there policies for security in network and system acquisition, development, and maintenance (including vulnerability handling)?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(e)"
  },
  {
    "id": "nis2_vuln_001",
    "module": "C",
    "question": "Do you have a Coordinated Vulnerability Disclosure (CVD) process (e.g., a 'security.txt' or web form) allowing external researchers to report bugs?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(e), Art. 12"
  },
  {
    "id": "nis2_audit_001",
    "module": "C",
    "question": "Do you perform regular effectiveness assessments (audits, penetration tests) of your cybersecurity measures?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(f)"
  },
  {
    "id": "nis2_hygiene_001",
    "module": "C",
    "question": "Do you enforce basic cyber hygiene regarding software updates (patch management)?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(g)"
  },
  {
    "id": "nis2_hygiene_002",
    "module": "C",
    "question": "Do you enforce basic cyber hygiene regarding password policies, identity management, and removal of legacy accounts?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(g)"
  },
  {
    "id": "nis2_train_001",
    "module": "C",
    "question": "Is there a mandatory cybersecurity training program for all employees (distinct from management training)?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(g)"
  },
  {
    "id": "nis2_crypto_001",
    "module": "C",
    "question": "Do you have a policy on the use of cryptography and encryption (at rest and in transit)?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(h)"
  },
  {
    "id": "nis2_hr_001",
    "module": "C",
    "question": "Do Human Resources policies cover security checks for personnel with access to sensitive systems (onboarding/offboarding)?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(i)"
  },
  {
    "id": "nis2_auth_001",
    "module": "C",
    "question": "Is Multi-Factor Authentication (MFA) technically enforced for all remote access and privileged accounts?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(j)"
  },
  {
    "id": "nis2_auth_002",
    "module": "C",
    "question": "Do you use secured voice, video, and text communication systems for sensitive operational data?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(j)"
  },
  {
    "id": "nis2_rpt_001",
    "module": "D",
    "question": "Does the organization have a capability to submit an 'Early Warning' to the CSIRT within 24 hours of becoming aware of a significant incident?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 23(4)(a)"
  },
  {
    "id": "nis2_rpt_002",
    "module": "D",
    "question": "Does the organization have a capability to submit a full 'Incident Notification' to the CSIRT within 72 hours?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 23(4)(b)"
  },
  {
    "id": "nis2_rpt_003",
    "module": "D",
    "question": "Is there a process to submit a 'Final Report' (including root cause and mitigation) no later than one month after the notification?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 23(4)(c)"
  },
  {
    "id": "nis2_rpt_004",
    "module": "D",
    "question": "Is there a mechanism to notify service recipients (customers) without undue delay if an incident is likely to adversely affect them?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 23(2)"
  },
  {
    "id": "nis2_supply_001",
    "module": "E",
    "question": "Do you maintain a registry of all direct suppliers and service providers relevant to the security of your network?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(d)"
  },
  {
    "id": "nis2_supply_002",
    "module": "E",
    "question": "Are specific security requirements (vulnerability handling, encryption, access) included in contracts with suppliers?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(2)(d)"
  },
  {
    "id": "nis2_supply_003",
    "module": "E",
    "question": "Do you conduct risk assessments of suppliers *before* onboarding them, considering the quality of their cybersecurity products?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 21(3)"
  },
  {
    "id": "nis2_sup_001",
    "module": "F",
    "question": "Is the organization prepared to provide evidence of policy implementation (logs, audit reports) upon request by the competent authority?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 32(2), Art. 33(2)"
  },
  {
    "id": "nis2_sup_002",
    "module": "F",
    "question": "Are the organization's financial figures (global turnover) accessible to calculate potential administrative fines?",
    "type": "select",
    "options": ["Yes", "No"],
    "nis2_reference": "Art. 34(4)"
  },
  {
    "id": "nis2_whois_001",
    "module": "G",
    "question": "(DNS/TLD Only) Do you maintain a complete database of domain name registration data (WHOIS) including registrant contact details?",
    "type": "select",
    "options": ["Yes", "No", "Not Applicable"],
    "nis2_reference": "Art. 28(1)"
  },
  {
    "id": "nis2_whois_002",
    "module": "G",
    "question": "(DNS/TLD Only) Do you have verification procedures to ensure the accuracy of registrant data?",
    "type": "select",
    "options": ["Yes", "No", "Not Applicable"],
    "nis2_reference": "Art. 28(3)"
  },
  {
    "id": "nis2_tel_001",
    "module": "G",
    "question": "(Telecom Only) Do you have specific measures to secure the integrity of signals and prevent jamming?",
    "type": "select",
    "options": ["Yes", "No", "Not Applicable"],
    "nis2_reference": "Recital 96, Art. 21"
  }
];
