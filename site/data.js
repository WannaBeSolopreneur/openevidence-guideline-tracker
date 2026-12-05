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
      "as_of": "2026-12-05",
      "days_elapsed": 6,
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
      "current_value": 92.0,
      "target_value": 48.0,
      "current_label": "92 hours",
      "target_label": "48 hours",
      "progress_ratio": 0.5217391304347826,
      "pace_ratio": null,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 2,
      "as_of": "2026-12-05",
      "days_elapsed": 6,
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
      "current_value": 0.36254980079681276,
      "target_value": 0.4,
      "current_label": "36.3%",
      "target_label": "40%",
      "progress_ratio": 0.9063745019920318,
      "pace_ratio": null,
      "status": "at_risk",
      "status_label": "At risk",
      "sort_order": 3,
      "as_of": "2026-12-05",
      "days_elapsed": 6,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    },
    {
      "goal_id": "high_impact_week",
      "label": "High-impact changes this week",
      "detail": "Example target. Boxed warnings, CDC recommendations, Class I recalls, and FDA guidance notices published this week. Pace line is day 6 of 7.",
      "unit": "count",
      "metric_kind": "pace",
      "direction": "higher",
      "current_value": 32.0,
      "target_value": 4.0,
      "current_label": "32",
      "target_label": "4",
      "progress_ratio": 8.0,
      "pace_ratio": 0.8571428571428571,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 4,
      "as_of": "2026-12-05",
      "days_elapsed": 6,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    }
  ],
  "sources": [
    {
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "fetched_at": "2026-12-05T20:07:44Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-03T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-05T20:07:44Z",
      "record_count": 63,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-01T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-05T20:07:44Z",
      "record_count": 68,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-11-25T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-05T20:07:44Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-07T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:286d959a-51cb-4dbd-a3e8-1ea2f00b54c7",
      "item_id": "openfda_label:286d959a-51cb-4dbd-a3e8-1ea2f00b54c7",
      "source_name": "FDA labels",
      "title": "METFORMIN HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=286d959a-51cb-4dbd-a3e8-1ea2f00b54c7",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-01T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:4b915436-1699-4e37-9af4-718f742de006",
      "item_id": "openfda_label:4b915436-1699-4e37-9af4-718f742de006",
      "source_name": "FDA labels",
      "title": "SACUBITRIL AND VALSARTAN",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4b915436-1699-4e37-9af4-718f742de006",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-01T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:86461915-9bc1-43d4-8d92-6eef3e56bd90",
      "item_id": "openfda_label:86461915-9bc1-43d4-8d92-6eef3e56bd90",
      "source_name": "FDA labels",
      "title": "DICLOFENAC POTASSIUM",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=86461915-9bc1-43d4-8d92-6eef3e56bd90",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-01T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:88af3365-1145-45a1-ab0f-1c794f0c13db",
      "item_id": "openfda_label:88af3365-1145-45a1-ab0f-1c794f0c13db",
      "source_name": "FDA labels",
      "title": "METFORMIN HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=88af3365-1145-45a1-ab0f-1c794f0c13db",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-01T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:8bfdc739-51b4-4914-9a60-923e83762307",
      "item_id": "openfda_label:8bfdc739-51b4-4914-9a60-923e83762307",
      "source_name": "FDA labels",
      "title": "HALOPERIDOL",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8bfdc739-51b4-4914-9a60-923e83762307",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-01T00:00:00Z",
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
      "item_id": "federal_register:2026-24352",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "Proposed Information Collection Activity, Tribal Maternal, Infant, and Early Childhood Home Visiting Program: Development and Implementation Grants Community Needs and Readiness Assessment Guidance and Implementation",
      "summary": "The Administration for Children and Families (ACF), Office of Early Childhood Development (ECD), is requesting revisions to the Tribal Maternal, Infant, and Early Childhood Home Visiting (MIECHV) Program: Development and Implementation Grants (DIG) Community Needs and Readiness",
      "source_url": "https://www.federalregister.gov/documents/2026/12/01/2026-24352/proposed-information-collection-activity-tribal-maternal-infant-and-early-childhood-home-visiting",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:21caded0-2ed7-4f7d-9856-27ef7c1a47c8",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "OXCARBAZEPINE",
      "summary": "1 INDICATIONS AND USAGE Oxcarbazepine extended-release tablets are indicated for the treatment of partial-onset seizures in patients 6 years of age and older. Oxcarbazepine extended-release tablets are indicated for the treatment of partial-onset seizures in patients 6 years of",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=21caded0-2ed7-4f7d-9856-27ef7c1a47c8",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:286d959a-51cb-4dbd-a3e8-1ea2f00b54c7",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "METFORMIN HYDROCHLORIDE",
      "summary": "WARNING: LACTIC ACIDOSIS Postmarketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmias. The onset of metformin-associated lactic acidosis is often subtle, accompanied only by nonspecific symptoms such",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=286d959a-51cb-4dbd-a3e8-1ea2f00b54c7",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Diabetes and metabolism",
      "code_label": "ICD-10 E11.9 Type 2 diabetes mellitus without complications. RxNorm 6809 metformin"
    },
    {
      "item_id": "openfda_label:3f733d7f-1213-4534-9433-0eb99a5abc2c",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "MODAFINIL",
      "summary": "1 INDICATIONS AND USAGE Modafinil tablets are indicated to improve wakefulness in adult patients with excessive sleepiness associated with narcolepsy, obstructive sleep apnea (OSA), or shift work disorder (SWD). Limitations of Use In OSA, modafinil tablets are indicated to treat",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3f733d7f-1213-4534-9433-0eb99a5abc2c",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:468105b9-48b3-4477-82c7-e7fb92460e28",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "Ertapenem (ERTAPENEM SODIUM)",
      "summary": "1 INDICATIONS AND USAGE Ertapenem for injection is a penem antibacterial indicated in adult patients and pediatric patients (3 months of age and older) for the treatment of the following moderate to severe infections caused by susceptible bacteria: Complicated intra-abdominal",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=468105b9-48b3-4477-82c7-e7fb92460e28",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Lung",
      "code_label": "ICD-10 J18.9 Pneumonia unspecified organism"
    },
    {
      "item_id": "openfda_label:4b915436-1699-4e37-9af4-718f742de006",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "SACUBITRIL AND VALSARTAN",
      "summary": "WARNING: FETAL TOXICITY • When pregnancy is detected, discontinue sacubitril and valsartan tablets as soon as possible ( 5.1 ) • Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus ( 5.1 ) WARNING: FETAL TOXICITY See full",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4b915436-1699-4e37-9af4-718f742de006",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Heart and vessels",
      "code_label": "ICD-10 I50.9 Heart failure unspecified. RxNorm 1656328 sacubitril. RxNorm 69749 valsartan"
    },
    {
      "item_id": "openfda_label:4ba31486-c9e7-4361-b658-5464dc9ebc14",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "ROSUVASTATIN",
      "summary": "1 INDICATIONS AND USAGE Rosuvastatin tablets are indicated: To reduce the risk of major adverse cardiovascular (CV) events (CV death, nonfatal myocardial infarction, nonfatal stroke, or an arterial revascularization procedure) in adults at increased risk for these events. As an",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4ba31486-c9e7-4361-b658-5464dc9ebc14",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I21.9 Acute myocardial infarction unspecified. RxNorm 301542 rosuvastatin"
    },
    {
      "item_id": "openfda_label:53221419-204c-40a2-9ec3-8e4b994dd39d",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "BISOPROLOL FUMARATE AND HYDROCHLOROTHIAZIDE",
      "summary": "INDICATIONS & USAGE Bisoprolol fumarate and hydrochlorothiazide tablets are indicated in the management of hypertension.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=53221419-204c-40a2-9ec3-8e4b994dd39d",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension. RxNorm 19484 bisoprolol. RxNorm 5487 hydrochlorothiazide"
    },
    {
      "item_id": "openfda_label:63a4b367-bf4b-4b5f-b3e9-394ba307886d",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "NITROFURANTOIN (MONOHYDRATE/MACROCRYSTALS)",
      "summary": "INDICATIONS AND USAGE Nitrofurantoin capsules (monohydrate/macrocrystals) are indicated only for the treatment of acute uncomplicated urinary tract infections (acute cystitis) caused by susceptible strains of Escherichia coli or Staphylococcus saprophyticus . Nitrofurantoin is",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=63a4b367-bf4b-4b5f-b3e9-394ba307886d",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:6d68dbd9-7d75-4ff1-91db-79ff8ae879ec",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "CEFIXIME",
      "summary": "1 INDICATIONS AND USAGE Cefixime is a cephalosporin antibacterial drug indicated in the treatment of adults and pediatric patients six months and older with the following infections: Uncomplicated Urinary Tract Infections ( 1.1 ) Otitis Media ( 1.2 ) Pharyngitis and Tonsillitis",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6d68dbd9-7d75-4ff1-91db-79ff8ae879ec",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:794d4a5a-de31-4878-95d5-23552dd2171e",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "BISOPROLOL FUMARATE AND HYDROCHLOROTHIAZIDE",
      "summary": "INDICATIONS AND USAGE Bisoprolol fumarate and hydrochlorothiazide tablets are indicated in the management of hypertension.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=794d4a5a-de31-4878-95d5-23552dd2171e",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension. RxNorm 19484 bisoprolol. RxNorm 5487 hydrochlorothiazide"
    },
    {
      "item_id": "openfda_label:7bb2078d-17c2-4e6a-9f61-26c7ecbce945",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "CYCLOSPORINE",
      "summary": "1 INDICATIONS AND USAGE Cyclosporine ophthalmic emulsion is indicated to increase tear production in patients whose tear production is presumed to be suppressed due to ocular inflammation associated with keratoconjunctivitis sicca. Increased tear production was not seen in",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7bb2078d-17c2-4e6a-9f61-26c7ecbce945",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 2572292 cyclosporine. RxNorm 3008 cyclosporine"
    },
    {
      "item_id": "openfda_label:86461915-9bc1-43d4-8d92-6eef3e56bd90",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "DICLOFENAC POTASSIUM",
      "summary": "WARNING: RISK OF SERIOUS CARDIOVASCULAR AND GASTROINTESTINAL EVENTS Cardiovascular Thrombotic Events Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be fatal.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=86461915-9bc1-43d4-8d92-6eef3e56bd90",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Heart and vessels",
      "code_label": "ICD-10 I21.9 Acute myocardial infarction unspecified. M05.9 Rheumatoid arthritis with rheumatoid factor unspecified"
    },
    {
      "item_id": "openfda_label:86b2455a-0489-405e-bd0b-9f79d3c5350d",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-01T00:00:00Z",
      "title": "ISOPROTERENOL HYDROCHLORIDE",
      "summary": "1 INDICATIONS AND USAGE Isoproterenol Hydrochloride Injection, USP is indicated: • To improve hemodynamic status in patients in distributive shock and shock due to reduced cardiac output • For bronchospasm occurring during anesthesia Isoproterenol Hydrochloride Injection, USP is",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=86b2455a-0489-405e-bd0b-9f79d3c5350d",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    }
  ],
  "areas": [
    {
      "area": "Heart and vessels",
      "item_count": 15
    },
    {
      "area": "Mental health",
      "item_count": 8
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 7
    },
    {
      "area": "Cancer",
      "item_count": 3
    },
    {
      "area": "Brain and nerves",
      "item_count": 2
    },
    {
      "area": "Infection",
      "item_count": 2
    },
    {
      "area": "Lung",
      "item_count": 2
    },
    {
      "area": "Not coded",
      "item_count": 212
    }
  ],
  "weekly": [
    {
      "week_start": "2026-08-17",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 0
    },
    {
      "week_start": "2026-08-17",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-08-17",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 4
    },
    {
      "week_start": "2026-08-17",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
    },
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
      "item_count": 23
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
      "item_count": 8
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
      "item_count": 63
    },
    {
      "week_start": "2026-11-30",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 0
    },
    {
      "week_start": "2026-11-30",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 17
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
      "item_count": 63
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 68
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
  "generated_at": "2026-12-05T20:07:44Z"
};
