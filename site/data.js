window.SITE_DATA = {
  "profile": {
    "name": "Asad Moulvi",
    "headline": "Data Scientist at DataQHealth",
    "about": "Built by Asad Moulvi, Data Scientist at DataQHealth, where I build healthcare data pipelines that process 10M+ records a year.",
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/WannaBeSolopreneur"
      },
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/in/asad-moulvi-aaa278175"
      },
      {
        "label": "Email",
        "href": "mailto:asad.moulvi01@gmail.com"
      }
    ]
  },
  "company": {
    "company": "OpenEvidence",
    "role": "Member of Technical Staff, Health Systems",
    "roleUrl": "https://jobs.ashbyhq.com/openevidence/79569aab-9bc6-4f0d-b98e-e2bdb9fe171a",
    "teamEmail": "engineering@openevidence.com",
    "heroLine": "A small live demo I built for OpenEvidence.",
    "disclaimer": "Independent demo using public data. Not affiliated with OpenEvidence.",
    "problem": "Guidance changes fast. A boxed warning, a CDC report, or an FDA notice can land in the middle of a busy clinic week. The update sits in a label or a federal document, and a doctor can miss it.",
    "solution": "A daily pipeline pulls public updates, keeps the link to the original document, and codes a change to a condition or a drug only when a phrase map or a public drug code says so. The tiles use example targets I set for this demo."
  },
  "goals": [
    {
      "goal_id": "sources_fresh",
      "label": "Sources refreshed today",
      "detail": "Example target. Share of the four public sources that returned on this run.",
      "unit": "ratio",
      "metric_kind": "snapshot",
      "direction": "higher",
      "current_value": 1.0,
      "target_value": 1.0,
      "current_label": "4 of 4",
      "target_label": "4 of 4",
      "progress_ratio": 1.0,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 1,
      "as_of": "2026-12-08",
      "days_elapsed": 2,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    },
    {
      "goal_id": "hours_to_surface",
      "label": "Hours to surface",
      "detail": "Example target. Median hours from the publish date to the first fetch, for items published in the last 7 days. A daily job first sees older items in that window, so the median is often a few days. Lower is better.",
      "unit": "hours",
      "metric_kind": "snapshot",
      "direction": "lower",
      "current_value": 133.0,
      "target_value": 48.0,
      "current_label": "133 hours",
      "target_label": "48 hours",
      "progress_ratio": 0.3609022556390977,
      "pace_ratio": null,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 2,
      "as_of": "2026-12-08",
      "days_elapsed": 2,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    },
    {
      "goal_id": "coded_share",
      "label": "Coded to ICD-10 or RxNorm",
      "detail": "Example target. Share of items with an ICD-10 phrase match or a confirmed RxNorm code.",
      "unit": "percent",
      "metric_kind": "snapshot",
      "direction": "higher",
      "current_value": 0.39215686274509803,
      "target_value": 0.4,
      "current_label": "39.2%",
      "target_label": "40%",
      "progress_ratio": 0.9803921568627451,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 3,
      "as_of": "2026-12-08",
      "days_elapsed": 2,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    },
    {
      "goal_id": "high_impact_week",
      "label": "High-impact changes this week",
      "detail": "Example target. Boxed warnings, CDC recommendations, Class I recalls, and FDA guidance notices published this week. Pace line is day 2 of 7.",
      "unit": "count",
      "metric_kind": "pace",
      "direction": "higher",
      "current_value": 2.0,
      "target_value": 4.0,
      "current_label": "2",
      "target_label": "4",
      "progress_ratio": 0.5,
      "pace_ratio": 0.2857142857142857,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 4,
      "as_of": "2026-12-08",
      "days_elapsed": 2,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    }
  ],
  "sources": [
    {
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "fetched_at": "2026-12-08T01:38:06Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-03T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-08T01:38:06Z",
      "record_count": 68,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-07T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-08T01:38:06Z",
      "record_count": 67,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-12-02T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-08T01:38:06Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-07T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:cfa0d79a-843c-4b88-95a1-e9511d649ca1",
      "item_id": "openfda_label:cfa0d79a-843c-4b88-95a1-e9511d649ca1",
      "source_name": "FDA labels",
      "title": "Klonopin (CLONAZEPAM)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cfa0d79a-843c-4b88-95a1-e9511d649ca1",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-03T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:50fcf452-2d21-493e-a1dd-0c6ea9ac6184",
      "item_id": "openfda_label:50fcf452-2d21-493e-a1dd-0c6ea9ac6184",
      "source_name": "FDA labels",
      "title": "LAMOTRIGINE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=50fcf452-2d21-493e-a1dd-0c6ea9ac6184",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-02T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:7d655d6d-01da-488c-bd4e-c7fbe0ace38c",
      "item_id": "openfda_label:7d655d6d-01da-488c-bd4e-c7fbe0ace38c",
      "source_name": "FDA labels",
      "title": "TESTOSTERONE GEL, 1%",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7d655d6d-01da-488c-bd4e-c7fbe0ace38c",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-02T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:be023bca-511e-4801-bd2b-e30dd1408772",
      "item_id": "openfda_label:be023bca-511e-4801-bd2b-e30dd1408772",
      "source_name": "FDA labels",
      "title": "METFORMIN HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=be023bca-511e-4801-bd2b-e30dd1408772",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-02T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:cd2ca915-5672-440d-a14e-b4d3b6a522f3",
      "item_id": "openfda_label:cd2ca915-5672-440d-a14e-b4d3b6a522f3",
      "source_name": "FDA labels",
      "title": "CLINDAMYCIN HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cd2ca915-5672-440d-a14e-b4d3b6a522f3",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-02T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
    {
      "item_id": "federal_register:2026-24746",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-07T00:00:00Z",
      "title": "Compliance Policy for Registration and Product Listing for Owners and Operators of Domestic Tobacco Product Establishments, Guidance for Industry, Availability",
      "summary": "The Food and Drug Administration (FDA, the Agency, or we) is announcing the availability of a final guidance for industry titled \"Compliance Policy for Registration and Product Listing for Owners and Operators of Domestic Tobacco Product Establishments.\" This guidance document",
      "source_url": "https://www.federalregister.gov/documents/2026/12/07/2026-24746/compliance-policy-for-registration-and-product-listing-for-owners-and-operators-of-domestic-tobacco",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24752",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-07T00:00:00Z",
      "title": "Providing Submissions in Electronic Format-Postmarketing Safety Reports (Revised), Draft Guidance for Industry, Availability",
      "summary": "The Food and Drug Administration (FDA or Agency) is announcing the availability of a draft guidance for industry titled \"Providing Submissions in Electronic Format--Postmarketing Safety Reports (Revised).\" This draft revises the final guidance, which was issued in April 2022,",
      "source_url": "https://www.federalregister.gov/documents/2026/12/07/2026-24752/providing-submissions-in-electronic-format-postmarketing-safety-reports-revised-draft-guidance-for",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24756",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-07T00:00:00Z",
      "title": "Agency Information Collection Activities: Proposed Collection, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/07/2026-24756/agency-information-collection-activities-proposed-collection-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:7951139c-b271-45a4-b523-34b23800917b",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-07T00:00:00Z",
      "title": "APRISO (MESALAMINE)",
      "summary": "1 INDICATIONS AND USAGE APRISO ® is indicated for the maintenance of remission of ulcerative colitis in adults. APRISO is an aminosalicylate indicated for the maintenance of remission of ulcerative colitis in adults. ( 1 )",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7951139c-b271-45a4-b523-34b23800917b",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 52582 mesalamine"
    },
    {
      "item_id": "federal_register:2026-24579",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "Reorganization of the National Center for Emerging and Zoonotic Infectious Diseases",
      "summary": "CDC has modified its structure. This notice announces the reorganization of the National Center for Emerging and Zoonotic Infectious Diseases (NCEZID). NCEZID has realigned offices, retitled divisions and branches, and modified mission and function statements.",
      "source_url": "https://www.federalregister.gov/documents/2026/12/04/2026-24579/reorganization-of-the-national-center-for-emerging-and-zoonotic-infectious-diseases",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24596",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "World Trade Center Health Program, Petitions 027, 028, 030, 037, 038, 040, 043, 044, 049, 054, 064, 065, 072, and 074-Autoimmune Diseases, Finding of Insufficient Evidence",
      "summary": "The Administrator of the World Trade Center (WTC) Health Program has received 14 petitions (Petitions 027, 028, 030, 037, 038, 040, 043, 044, 049, 054, 064, 065, 072, and 074) to add autoimmune diseases to the List of WTC-Related Health Conditions. Upon reviewing the scientific",
      "source_url": "https://www.federalregister.gov/documents/2026/12/04/2026-24596/world-trade-center-health-program-petitions-027-028-030-037-038-040-043-044-049-054-064-065-072-and",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24602",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "Medical Devices, General and Plastic Surgery Devices, Classification of the Table Mounted Miniaturized Electromechanical Surgical System",
      "summary": "The Food and Drug Administration (FDA) is classifying the table mounted miniaturized electromechanical surgical system into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified language for",
      "source_url": "https://www.federalregister.gov/documents/2026/12/04/2026-24602/medical-devices-general-and-plastic-surgery-devices-classification-of-the-table-mounted-miniaturized",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24604",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "Medical Devices, Hematology and Pathology Devices, Classification of the Automated Cell-Locating Device for Bone Marrow Aspirate",
      "summary": "The Food and Drug Administration (FDA) is classifying the automated cell-locating device for bone marrow aspirate into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified language for",
      "source_url": "https://www.federalregister.gov/documents/2026/12/04/2026-24604/medical-devices-hematology-and-pathology-devices-classification-of-the-automated-cell-locating",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:766974",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-03T00:00:00Z",
      "title": "HIV Outbreak and Associated Hepatitis C Virus Infection Among Persons Who Inject Drugs - Penobscot County, Maine, 2023 - 2026",
      "summary": "This report describes community interventions during an outbreak of HIV infections among people who inject drugs in Maine.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7547a1.htm?s_cid=OS_mm7547a1_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Infection",
      "code_label": "ICD-10 B18.2 Chronic viral hepatitis C. B20 Human immunodeficiency virus disease"
    },
    {
      "item_id": "cdc_mmwr:766975",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-03T00:00:00Z",
      "title": "Outbreak of Shiga Toxin - Producing Escherichia coli O157:H7 Infections Associated with Untreated Recreational Water - California, June - July 2025",
      "summary": "This report describes five STEC O157:H7 infections among children after exposure to untreated recreational water.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7547a2.htm?s_cid=OS_mm7547a2_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:766976",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-03T00:00:00Z",
      "title": "Trends in Drug Form at Overdose Death Scenes and in Fentanyl Concentrations in Urine ― United States, January 2023 - September 2026",
      "summary": "This report describes percentages of deaths with illegally manufactured fentanyls in different forms.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7547a3.htm?s_cid=OS_mm7547a3_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 4337 fentanyl"
    },
    {
      "item_id": "federal_register:2026-24478",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-03T00:00:00Z",
      "title": "E6(R3) Good Clinical Practice: Annex 2, International Council for Harmonisation, Guidance for Industry, Availability",
      "summary": "The Food and Drug Administration (FDA or Agency) is announcing the availability of a final guidance for industry titled \"E6(R3) Good Clinical Practice: Annex 2.\" The guidance was prepared under the auspices of the International Council for Harmonisation of Technical Requirements",
      "source_url": "https://www.federalregister.gov/documents/2026/12/03/2026-24478/e6r3-good-clinical-practice-annex-2-international-council-for-harmonisation-guidance-for-industry",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24479",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-03T00:00:00Z",
      "title": "Section 505(b)(2) Applications Proposing Nonprescription Use, Request for Information",
      "summary": "The Food and Drug Administration (FDA, the Agency, or we) is announcing a request for information from the public regarding new drug applications (NDAs) submitted pursuant to section 505(b)(2) of the Federal Food, Drug, and Cosmetic Act (FD&C Act) that propose nonprescription",
      "source_url": "https://www.federalregister.gov/documents/2026/12/03/2026-24479/section-505b2-applications-proposing-nonprescription-use-request-for-information",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:ce3ef5cf-3087-4d92-9d94-9eb8287228db",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-03T00:00:00Z",
      "title": "VFEND (VORICONAZOLE)",
      "summary": "1 INDICATIONS AND USAGE VFEND is an azole antifungal indicated for the treatment of adults and pediatric patients 2 years of age and older with: • Invasive aspergillosis ( 1.1 ) • Candidemia in non-neutropenics and other deep tissue Candida infections ( 1.2 ) • Esophageal",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ce3ef5cf-3087-4d92-9d94-9eb8287228db",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:cfa0d79a-843c-4b88-95a1-e9511d649ca1",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-03T00:00:00Z",
      "title": "Klonopin (CLONAZEPAM)",
      "summary": "WARNING: RISKS FROM CONCOMITANT USE WITH OPIOIDS, ABUSE, MISUSE, AND ADDICTION, and DEPENDENCE AND WITHDRAWAL REACTIONS Concomitant use of benzodiazepines and opioids may result in profound sedation, respiratory depression, coma, and death. Reserve concomitant prescribing of",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cfa0d79a-843c-4b88-95a1-e9511d649ca1",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 2598 clonazepam"
    },
    {
      "item_id": "federal_register:2026-24391",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "Medical Devices, Radiology Devices, Classification of the Radiology Software for Opportunistic Evaluation of Low Bone Mineral Density",
      "summary": "The Food and Drug Administration (FDA) is classifying the radiology software for opportunistic evaluation of low bone mineral density into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the",
      "source_url": "https://www.federalregister.gov/documents/2026/12/02/2026-24391/medical-devices-radiology-devices-classification-of-the-radiology-software-for-opportunistic",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24392",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "Recommendations for Testing Blood Donations for Human T-Lymphotropic Viruses I and II, Draft Guidance for Industry, Availability",
      "summary": "The Food and Drug Administration (FDA or Agency) is announcing the availability of a draft document titled \"Recommendations for Testing Blood Donations for Human T-lymphotropic Viruses I and II.\" The draft guidance document provides FDA's revised recommendations for testing",
      "source_url": "https://www.federalregister.gov/documents/2026/12/02/2026-24392/recommendations-for-testing-blood-donations-for-human-t-lymphotropic-viruses-i-and-ii-draft-guidance",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24393",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "Medical Devices, Exemption From Premarket Notification: Sunlamp Products Using Light-Emitting Diode (LED) Ultraviolet Light Sources for Aesthetic Tanning",
      "summary": "The Food and Drug Administration (FDA) is announcing that it has received a petition requesting partial exemption from the premarket notification requirements for certain sunlamp products. Specifically, the petition requests exemption from the premarket notification requirements",
      "source_url": "https://www.federalregister.gov/documents/2026/12/02/2026-24393/medical-devices-exemption-from-premarket-notification-sunlamp-products-using-light-emitting-diode",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24395",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "Medical Devices, Cardiovascular Devices, Classification of the Temporary Coil Embolization Assist Device for Peripheral Vascular Use",
      "summary": "The Food and Drug Administration (FDA) is classifying the temporary coil embolization assist device for peripheral vascular use into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified",
      "source_url": "https://www.federalregister.gov/documents/2026/12/02/2026-24395/medical-devices-cardiovascular-devices-classification-of-the-temporary-coil-embolization-assist",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_enforcement:D-0194-2027",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "Propranolol Hydrochloride, 60 mg, Extended-Release Capsules, USP, 100-count bottles, Rx only, Manufactured by: Adare Pharmaceuticals Inc., Vandalia, OH 04377, Distributed by:",
      "summary": "Presence of Foreign Substance: metal contamination identified as austenitic stainless steel",
      "source_url": "https://api.fda.gov/drug/enforcement.json?search=recall_number:\"D-0194-2027\"&limit=1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 856481 propranolol hydrochloride. RxNorm 856460 propranolol hydrochloride. RxNorm 856535 propranolol hydrochloride"
    },
    {
      "item_id": "openfda_enforcement:D-0195-2027",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "Oxycodone Hydrochloride Tablets, USP, 5 mg, 100 Tablets per carton (10 x 10 unit dose blister cards), Rx Only, Distributed by: American Health Packaging, Columbus, Ohio 43217. NDC",
      "summary": "Defective Container: card seal defects (weak/nonexistent seals), leading to the tablets falling out of their cavities.",
      "source_url": "https://api.fda.gov/drug/enforcement.json?search=recall_number:\"D-0195-2027\"&limit=1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 1049618 oxycodone hydrochloride. RxNorm 1049621 oxycodone hydrochloride. RxNorm 1049611 oxycodone hydrochloride"
    },
    {
      "item_id": "openfda_label:225d0d8e-964d-4539-9157-33e9feeb10bc",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "BETAMETHASONE SODIUM PHOSPHATE AND BETAMETHASONE ACETATE",
      "summary": "INDICATIONS AND USAGE When oral therapy is not feasible, the intramuscular use of Betamethasone Sodium Phosphate and Betamethasone Acetate Injectable Suspension is indicated as follows: Allergic States: Control of severe or incapacitating allergic conditions intractable to",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=225d0d8e-964d-4539-9157-33e9feeb10bc",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Lung",
      "code_label": "ICD-10 J45.909 Unspecified asthma uncomplicated"
    },
    {
      "item_id": "openfda_label:50fcf452-2d21-493e-a1dd-0c6ea9ac6184",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "LAMOTRIGINE",
      "summary": "WARNING: SERIOUS SKIN RASHES Lamotrigine can cause serious rashes requiring hospitalization and discontinuation of treatment. The incidence of these rashes, which have included Stevens-Johnson syndrome, is approximately 0.3% to 0.8% in pediatric patients (aged 2 to 17 years) and",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=50fcf452-2d21-493e-a1dd-0c6ea9ac6184",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Brain and nerves",
      "code_label": "ICD-10 G40.909 Epilepsy unspecified not intractable without status epilepticus. RxNorm 2002 carbamazepine. RxNorm 28439 lamotrigine. RxNorm 8183 phenytoin"
    },
    {
      "item_id": "openfda_label:6773eb58-93b0-4e86-b780-7dde378c0bc3",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "Super Mint Prescription (ANTICAVITY TOOTHPASTE)",
      "summary": "Label updated in the openFDA drug label index.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6773eb58-93b0-4e86-b780-7dde378c0bc3",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:7d655d6d-01da-488c-bd4e-c7fbe0ace38c",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "TESTOSTERONE GEL, 1%",
      "summary": "WARNING: SECONDARY EXPOSURE TO TESTOSTERONE Virilization has been reported in children who were secondarily exposed to testosterone gel [see Warnings and Precautions ( 5.2 ) and Adverse Reactions ( 6.2 )] . Children should avoid contact with unwashed or unclothed application",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7d655d6d-01da-488c-bd4e-c7fbe0ace38c",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 10379 testosterone"
    },
    {
      "item_id": "openfda_label:88a744d8-a95e-4c63-8b25-52f5039b6ba1",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "CEPHALEXIN",
      "summary": "1 INDICATIONS AND USAGE Cephalexin capsules are a cephalosporin antibacterial drug indicated for the treatment of the following infections caused by susceptible isolates of designated bacteria Respiratory tract infection ( 1.1 ) Otitis media ( 1.2 ) Skin and skin structure",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=88a744d8-a95e-4c63-8b25-52f5039b6ba1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:8d3e9c30-8dcf-491a-a515-6890b391398e",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "BISOPROLOL FUMARATE AND HYDROCHLOROTHIAZIDE",
      "summary": "INDICATIONS AND USAGE Bisoprolol fumarate and hydrochlorothiazide tablets are indicated in the management of hypertension.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8d3e9c30-8dcf-491a-a515-6890b391398e",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension. RxNorm 19484 bisoprolol. RxNorm 5487 hydrochlorothiazide"
    },
    {
      "item_id": "openfda_label:af9b6086-4bf2-472c-8740-4134eaaebace",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "APREPITANT",
      "summary": "1 INDICATIONS AND USAGE Aprepitant is a substance P/neurokinin 1 (NK1) receptor antagonist. Aprepitant capsules are indicated • in combination with other antiemetic agents, in patients 12 years of age and older for prevention of: o acute and delayed nausea and vomiting",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=af9b6086-4bf2-472c-8740-4134eaaebace",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 2555 cisplatin"
    },
    {
      "item_id": "openfda_label:b5b088b9-8f90-468f-b7a4-a5274aa0aec9",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "PREDNISONE",
      "summary": "INDICATIONS AND USAGE PredniSONE Tablets are indicated in the following conditions: 1. Endocrine Disorders Primary or secondary adrenocortical insufficiency (hydrocortisone or cortisone is the first choice, synthetic analogs may be used in conjunction with mineralocorticoids",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b5b088b9-8f90-468f-b7a4-a5274aa0aec9",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 5492 hydrocortisone. RxNorm 8640 prednisone"
    },
    {
      "item_id": "openfda_label:bbaccbe4-82ac-4c51-8fc4-a96bf86dfef2",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-02T00:00:00Z",
      "title": "Super Chocolate Prescription (ANTICAVITY TOOTHPASTE)",
      "summary": "Label updated in the openFDA drug label index.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bbaccbe4-82ac-4c51-8fc4-a96bf86dfef2",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    }
  ],
  "areas": [
    {
      "area": "Heart and vessels",
      "item_count": 16
    },
    {
      "area": "Mental health",
      "item_count": 10
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 7
    },
    {
      "area": "Lung",
      "item_count": 3
    },
    {
      "area": "Brain and nerves",
      "item_count": 2
    },
    {
      "area": "Cancer",
      "item_count": 2
    },
    {
      "area": "Infection",
      "item_count": 1
    },
    {
      "area": "Not coded",
      "item_count": 214
    }
  ],
  "weekly": [
    {
      "week_start": "2026-08-24",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 0
    },
    {
      "week_start": "2026-08-24",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-08-24",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 2
    },
    {
      "week_start": "2026-08-24",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
    },
    {
      "week_start": "2026-08-31",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 0
    },
    {
      "week_start": "2026-08-31",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-08-31",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 3
    },
    {
      "week_start": "2026-08-31",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
    },
    {
      "week_start": "2026-09-07",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 2
    },
    {
      "week_start": "2026-09-07",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-09-07",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 2
    },
    {
      "week_start": "2026-09-07",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
    },
    {
      "week_start": "2026-09-14",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 2
    },
    {
      "week_start": "2026-09-14",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-09-14",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 3
    },
    {
      "week_start": "2026-09-14",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
    },
    {
      "week_start": "2026-09-21",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 4
    },
    {
      "week_start": "2026-09-21",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-09-21",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 1
    },
    {
      "week_start": "2026-09-21",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
    },
    {
      "week_start": "2026-09-28",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 3
    },
    {
      "week_start": "2026-09-28",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-09-28",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 1
    },
    {
      "week_start": "2026-09-28",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
    },
    {
      "week_start": "2026-10-05",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 2
    },
    {
      "week_start": "2026-10-05",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-10-05",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 3
    },
    {
      "week_start": "2026-10-05",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
    },
    {
      "week_start": "2026-10-12",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 10
    },
    {
      "week_start": "2026-10-12",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-10-12",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 4
    },
    {
      "week_start": "2026-10-12",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
    },
    {
      "week_start": "2026-10-19",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 2
    },
    {
      "week_start": "2026-10-19",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-10-19",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 0
    },
    {
      "week_start": "2026-10-19",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
    },
    {
      "week_start": "2026-10-26",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 3
    },
    {
      "week_start": "2026-10-26",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-10-26",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 4
    },
    {
      "week_start": "2026-10-26",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 8
    },
    {
      "week_start": "2026-11-02",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 2
    },
    {
      "week_start": "2026-11-02",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-11-02",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 0
    },
    {
      "week_start": "2026-11-02",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 13
    },
    {
      "week_start": "2026-11-09",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 2
    },
    {
      "week_start": "2026-11-09",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-11-09",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 20
    },
    {
      "week_start": "2026-11-09",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 20
    },
    {
      "week_start": "2026-11-16",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 2
    },
    {
      "week_start": "2026-11-16",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-11-16",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 8
    },
    {
      "week_start": "2026-11-16",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 11
    },
    {
      "week_start": "2026-11-23",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 3
    },
    {
      "week_start": "2026-11-23",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-11-23",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 9
    },
    {
      "week_start": "2026-11-23",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 8
    },
    {
      "week_start": "2026-11-30",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 3
    },
    {
      "week_start": "2026-11-30",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 67
    },
    {
      "week_start": "2026-11-30",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 2
    },
    {
      "week_start": "2026-11-30",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 17
    },
    {
      "week_start": "2026-12-07",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 0
    },
    {
      "week_start": "2026-12-07",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 1
    },
    {
      "week_start": "2026-12-07",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 0
    },
    {
      "week_start": "2026-12-07",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 3
    }
  ],
  "counts": [
    {
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 40
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 68
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 67
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 80
    }
  ],
  "build": {
    "tests_passed": 39,
    "tests_total": 39,
    "freshness_passed": 5,
    "freshness_total": 5,
    "models": [
      "intermediate/int_guideline_items",
      "intermediate/int_item_icd10",
      "intermediate/int_item_rxnorm",
      "marts/fct_guideline_changes",
      "marts/mart_actions_this_week",
      "marts/mart_changes_by_area",
      "marts/mart_feed",
      "marts/mart_goal_status",
      "marts/mart_recent_changes",
      "marts/mart_source_freshness",
      "marts/mart_weekly_volume",
      "metric_time_spine",
      "staging/stg_drug_candidates",
      "staging/stg_federal_register",
      "staging/stg_fetch_meta",
      "staging/stg_first_seen",
      "staging/stg_goals",
      "staging/stg_icd10_keywords",
      "staging/stg_mmwr",
      "staging/stg_openfda_enforcement",
      "staging/stg_openfda_labels",
      "staging/stg_rxnorm_lookup"
    ]
  },
  "generated_at": "2026-12-08T01:38:06Z"
};
