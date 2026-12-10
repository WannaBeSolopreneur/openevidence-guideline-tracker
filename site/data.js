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
      "as_of": "2026-12-10",
      "days_elapsed": 4,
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
      "current_value": 119.0,
      "target_value": 48.0,
      "current_label": "119 hours",
      "target_label": "48 hours",
      "progress_ratio": 0.40336134453781514,
      "pace_ratio": null,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 2,
      "as_of": "2026-12-10",
      "days_elapsed": 4,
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
      "current_value": 0.3916349809885932,
      "target_value": 0.4,
      "current_label": "39.2%",
      "target_label": "40%",
      "progress_ratio": 0.9790874524714829,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 3,
      "as_of": "2026-12-10",
      "days_elapsed": 4,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    },
    {
      "goal_id": "high_impact_week",
      "label": "High-impact changes this week",
      "detail": "Example target. Boxed warnings, CDC recommendations, Class I recalls, and FDA guidance notices published this week. Pace line is day 4 of 7.",
      "unit": "count",
      "metric_kind": "pace",
      "direction": "higher",
      "current_value": 2.0,
      "target_value": 4.0,
      "current_label": "2",
      "target_label": "4",
      "progress_ratio": 0.5,
      "pace_ratio": 0.5714285714285714,
      "status": "at_risk",
      "status_label": "At risk",
      "sort_order": 4,
      "as_of": "2026-12-10",
      "days_elapsed": 4,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    }
  ],
  "sources": [
    {
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "fetched_at": "2026-12-10T02:41:38Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-08T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-10T02:41:38Z",
      "record_count": 76,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-07T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-10T02:41:38Z",
      "record_count": 67,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-12-02T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-10T02:41:38Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-09T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:20735c2e-6304-425f-a4e4-584f6f90d6a0",
      "item_id": "openfda_label:20735c2e-6304-425f-a4e4-584f6f90d6a0",
      "source_name": "FDA labels",
      "title": "AMPHETAMINE SULFATE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=20735c2e-6304-425f-a4e4-584f6f90d6a0",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-04T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:2bb3a2d1-76c4-42e6-8553-aa95f263175b",
      "item_id": "openfda_label:2bb3a2d1-76c4-42e6-8553-aa95f263175b",
      "source_name": "FDA labels",
      "title": "SERTRALINE HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2bb3a2d1-76c4-42e6-8553-aa95f263175b",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-04T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:408c977c-2cf7-4175-877d-d221ed49248a",
      "item_id": "openfda_label:408c977c-2cf7-4175-877d-d221ed49248a",
      "source_name": "FDA labels",
      "title": "IBUPROFEN",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=408c977c-2cf7-4175-877d-d221ed49248a",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-04T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:49ec5ac8-a626-4ab2-9799-8a138920201e",
      "item_id": "openfda_label:49ec5ac8-a626-4ab2-9799-8a138920201e",
      "source_name": "FDA labels",
      "title": "OLMESARTAN MEDOXOMIL / AMLODIPINE BESYLATE / HYDROCHLOROTHIAZIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=49ec5ac8-a626-4ab2-9799-8a138920201e",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-04T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:63e3a25b-a9e2-449d-8631-41f700f4cdeb",
      "item_id": "openfda_label:63e3a25b-a9e2-449d-8631-41f700f4cdeb",
      "source_name": "FDA labels",
      "title": "PERPHENAZINE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=63e3a25b-a9e2-449d-8631-41f700f4cdeb",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-04T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
    {
      "item_id": "federal_register:2026-24949",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-09T00:00:00Z",
      "title": "Agency Information Collection Activities: Proposed Collection: Public Comment Request, Information Collection Request Title: Health Resources and Services Administration Uniform Data System, OMB No. 0915-0193-Revision",
      "summary": "In compliance with the requirement for opportunity for public comment on proposed data collection projects of the Paperwork Reduction Act of 1995, HRSA announces plans to submit an Information Collection Request (ICR), described below, to the Office of Management and Budget",
      "source_url": "https://www.federalregister.gov/documents/2026/12/09/2026-24949/agency-information-collection-activities-proposed-collection-public-comment-request-information",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24980",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-09T00:00:00Z",
      "title": "Medical Devices, General Hospital and Personal Use Devices, Classification of the Software Device To Aid in the Prediction or Diagnosis of Sepsis",
      "summary": "The Food and Drug Administration (FDA) is classifying the software device to aid in the prediction or diagnosis of sepsis into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified language",
      "source_url": "https://www.federalregister.gov/documents/2026/12/09/2026-24980/medical-devices-general-hospital-and-personal-use-devices-classification-of-the-software-device-to",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Infection",
      "code_label": "ICD-10 A41.9 Sepsis unspecified organism"
    },
    {
      "item_id": "federal_register:2026-24981",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-09T00:00:00Z",
      "title": "Medical Devices, Ophthalmic Devices, Classification of the Home Monitoring Ophthalmic Imaging Device",
      "summary": "The Food and Drug Administration (FDA) is classifying the home monitoring ophthalmic imaging device into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified language for classification of",
      "source_url": "https://www.federalregister.gov/documents/2026/12/09/2026-24981/medical-devices-ophthalmic-devices-classification-of-the-home-monitoring-ophthalmic-imaging-device",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24982",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-09T00:00:00Z",
      "title": "Medical Devices, Orthopedic Devices, Classification of the Limb and Joint Salvage Device With Quaternary Ammonium Compound Coating",
      "summary": "The Food and Drug Administration (FDA) is classifying the limb and joint salvage device with quaternary ammonium compound coating into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified",
      "source_url": "https://www.federalregister.gov/documents/2026/12/09/2026-24982/medical-devices-orthopedic-devices-classification-of-the-limb-and-joint-salvage-device-with",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24983",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-09T00:00:00Z",
      "title": "Medical Devices, General and Plastic Surgery Devices, Classification of the Electromechanical System for Open Microsurgery",
      "summary": "The Food and Drug Administration (FDA) is classifying the electromechanical system for open microsurgery into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified language for classification",
      "source_url": "https://www.federalregister.gov/documents/2026/12/09/2026-24983/medical-devices-general-and-plastic-surgery-devices-classification-of-the-electromechanical-system",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24984",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-09T00:00:00Z",
      "title": "Medical Devices, General Hospital and Personal Use Devices, Classification of the Body Temperature Sensing Software",
      "summary": "The Food and Drug Administration (FDA) is classifying the body temperature sensing software into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified language for classification of the body",
      "source_url": "https://www.federalregister.gov/documents/2026/12/09/2026-24984/medical-devices-general-hospital-and-personal-use-devices-classification-of-the-body-temperature",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:767031",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-08T00:00:00Z",
      "title": "Surveillance Summaries: Pertussis Surveillance - United States, 2010 - 2025",
      "summary": "This report describes data on confirmed and probably cases of pertussis in the U.S. during 2010 - 2025.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/ss/ss7508a1.htm?s_cid=OS_ss7508a1_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24800",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-08T00:00:00Z",
      "title": "Agency Forms Undergoing Paperwork Reduction Act Review",
      "summary": "Federal Register document.",
      "source_url": "https://www.federalregister.gov/documents/2026/12/08/2026-24800/agency-forms-undergoing-paperwork-reduction-act-review",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24801",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-08T00:00:00Z",
      "title": "Agency Forms Undergoing Paperwork Reduction Act Review",
      "summary": "Federal Register document.",
      "source_url": "https://www.federalregister.gov/documents/2026/12/08/2026-24801/agency-forms-undergoing-paperwork-reduction-act-review",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24802",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-08T00:00:00Z",
      "title": "Proposed Data Collection Submitted for Public Comment and Recommendations",
      "summary": "The Centers for Disease Control and Prevention (CDC), as part of its continuing effort to reduce public burden and maximize the utility of government information, invites the general public and other federal agencies the opportunity to comment on a continuing information",
      "source_url": "https://www.federalregister.gov/documents/2026/12/08/2026-24802/proposed-data-collection-submitted-for-public-comment-and-recommendations",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24803",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-08T00:00:00Z",
      "title": "Proposed Data Collection Submitted for Public Comment and Recommendations",
      "summary": "The Centers for Disease Control and Prevention (CDC), as part of its continuing effort to reduce public burden and maximize the utility of government information, invites the general public and other federal agencies the opportunity to comment on a proposed information",
      "source_url": "https://www.federalregister.gov/documents/2026/12/08/2026-24803/proposed-data-collection-submitted-for-public-comment-and-recommendations",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24834",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-08T00:00:00Z",
      "title": "Sunlamp Products, Amendment to Performance Standard",
      "summary": "The Food and Drug Administration (FDA, we, or the Agency) is issuing a final rule to amend the electronic product performance standard for sunlamp products and ultraviolet (UV) lamps intended for use in these products. The standard was last substantively amended in 1985, and",
      "source_url": "https://www.federalregister.gov/documents/2026/12/08/2026-24834/sunlamp-products-amendment-to-performance-standard",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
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
      "item_id": "openfda_label:077c0f39-a3a2-4b2b-a184-09131889dcfb",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "Inbrija (LEVODOPA)",
      "summary": "1 INDICATIONS AND USAGE INBRIJA is indicated for the intermittent treatment of OFF episodes in patients with Parkinson's disease treated with carbidopa/levodopa. INBRIJA is an aromatic amino acid indicated for the intermittent treatment of OFF episodes in patients with",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=077c0f39-a3a2-4b2b-a184-09131889dcfb",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 2019 carbidopa. RxNorm 6375 levodopa"
    },
    {
      "item_id": "openfda_label:0ae219fe-c608-3442-e063-6394a90a7268",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "PROGESTERONE",
      "summary": "INDICATIONS AND USAGE This drug is indicated in amenorrhea and abnormal uterine bleeding due to hormonal imbalance in the absence of organic pathology, such as submucous fibroids or uterine cancer.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ae219fe-c608-3442-e063-6394a90a7268",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:0b6d345a-d2eb-47e7-ba69-368af011d0ab",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "HYDRALAZINE HYDROCHLORIDE",
      "summary": "INDICATIONS AND USAGE Essential hypertension, alone or as an adjunct.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0b6d345a-d2eb-47e7-ba69-368af011d0ab",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension. RxNorm 5470 hydralazine"
    },
    {
      "item_id": "openfda_label:17b24a0b-03e4-4b58-87ab-3d66fec30226",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "MIDODRINE HYDROCHLORIDE",
      "summary": "INDICATIONS AND USAGE Midodrine hydrochloride tablets, USP are indicated for the treatment of symptomatic orthostatic hypotension (OH). Because midodrine hydrochloride tablets, USP can cause marked elevation of supine blood pressure (BP > 200 mmHg systolic), it should be used in",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=17b24a0b-03e4-4b58-87ab-3d66fec30226",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:1af098ad-28b5-463f-8efa-24d70a77d64c",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "GABAPENTIN",
      "summary": "1 INDICATIONS AND USAGE Gabapentin is indicated for: Management of postherpetic neuralgia in adults Adjunctive therapy in the treatment of partial onset seizures, with and without secondary generalization, in adults and pediatric patients 3 years and older with epilepsy",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1af098ad-28b5-463f-8efa-24d70a77d64c",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Brain and nerves",
      "code_label": "ICD-10 G40.909 Epilepsy unspecified not intractable without status epilepticus. RxNorm 25480 gabapentin"
    },
    {
      "item_id": "openfda_label:20735c2e-6304-425f-a4e4-584f6f90d6a0",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "AMPHETAMINE SULFATE",
      "summary": "WARNING WARNING: ABUSE, MISUSE, AND ADDICTION AMPHETAMINE SULFATE TABLET HAS A HIGH POTENTIAL FOR ABUSE AND MISUSE, WHICH CAN LEAD TO THE DEVELOPMENT OF A SUBSTANCE USE DISORDER, INCLUDING ADDICTION. MISUSE AND ABUSE OF CNS STIMULANTS, INCLUDING AMPHETAMINE SULFATE, CAN RESULT",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=20735c2e-6304-425f-a4e4-584f6f90d6a0",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:2bb3a2d1-76c4-42e6-8553-aa95f263175b",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "SERTRALINE HYDROCHLORIDE",
      "summary": "WARNING: SUICIDAL THOUGHTS AND BEHAVIORS Antidepressants increased the risk of suicidal thoughts and behavior in pediatric and young adult patients in short-term studies. Closely monitor all antidepressant-treated patients for clinical worsening, and for emergence of suicidal",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2bb3a2d1-76c4-42e6-8553-aa95f263175b",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. F41.9 Anxiety disorder unspecified. R45.851 Suicidal ideations. RxNorm 36437 sertraline"
    },
    {
      "item_id": "openfda_label:309aeb1b-8022-4df7-8194-ae6529e3395c",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "ROCURONIUM BROMIDE",
      "summary": "1 INDICATIONS AND USAGE Rocuronium bromide injection is indicated for inpatients and outpatients as an adjunct to general anesthesia to facilitate both rapid sequence and routine tracheal intubation, and to provide skeletal muscle relaxation during surgery or mechanical",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=309aeb1b-8022-4df7-8194-ae6529e3395c",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 68139 rocuronium"
    },
    {
      "item_id": "openfda_label:392657a9-955c-42c2-814c-1890ece45afa",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "ROSUVASTATIN CALCIUM",
      "summary": "1 INDICATIONS AND USAGE Rosuvastatin tablets are indicated: • To reduce the risk of major adverse cardiovascular (CV) events (CV death, nonfatal myocardial infarction, nonfatal stroke, or an arterial revascularization procedure) in adults at increased risk for CV events. • As an",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=392657a9-955c-42c2-814c-1890ece45afa",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I21.9 Acute myocardial infarction unspecified. RxNorm 301542 rosuvastatin"
    },
    {
      "item_id": "openfda_label:3cd58de4-9c48-46a0-a19e-11339ec33aca",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-04T00:00:00Z",
      "title": "PROPRANOLOL HYDROCHLORIDE",
      "summary": "INDICATIONS AND USAGE Hypertension Propranolol hydrochloride tablets, USP are indicated in the management of hypertension. It may be used alone or used in combination with other antihypertensive agents, particularly a thiazide diuretic. Propranolol hydrochloride tablets, USP are",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3cd58de4-9c48-46a0-a19e-11339ec33aca",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I48.91 Unspecified atrial fibrillation. I10 Essential hypertension. RxNorm 8787 propranolol"
    }
  ],
  "areas": [
    {
      "area": "Heart and vessels",
      "item_count": 22
    },
    {
      "area": "Mental health",
      "item_count": 7
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 6
    },
    {
      "area": "Brain and nerves",
      "item_count": 4
    },
    {
      "area": "Cancer",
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
      "item_count": 218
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
      "item_count": 1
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
      "item_count": 0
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
      "item_count": 12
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
      "item_count": 75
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
      "item_count": 15
    },
    {
      "week_start": "2026-12-07",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 1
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
      "item_count": 14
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
      "item_count": 76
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
  "generated_at": "2026-12-10T02:41:38Z"
};
