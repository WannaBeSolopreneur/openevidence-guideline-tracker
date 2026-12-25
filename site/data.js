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
      "as_of": "2026-12-25",
      "days_elapsed": 5,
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
      "current_value": 90.0,
      "target_value": 48.0,
      "current_label": "90 hours",
      "target_label": "48 hours",
      "progress_ratio": 0.5333333333333333,
      "pace_ratio": null,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 2,
      "as_of": "2026-12-25",
      "days_elapsed": 5,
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
      "current_value": 0.42748091603053434,
      "target_value": 0.4,
      "current_label": "42.7%",
      "target_label": "40%",
      "progress_ratio": 1.0687022900763359,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 3,
      "as_of": "2026-12-25",
      "days_elapsed": 5,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    },
    {
      "goal_id": "high_impact_week",
      "label": "High-impact changes this week",
      "detail": "Example target. Boxed warnings, CDC recommendations, Class I recalls, and FDA guidance notices published this week. Pace line is day 5 of 7.",
      "unit": "count",
      "metric_kind": "pace",
      "direction": "higher",
      "current_value": 32.0,
      "target_value": 4.0,
      "current_label": "32",
      "target_label": "4",
      "progress_ratio": 8.0,
      "pace_ratio": 0.7142857142857143,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 4,
      "as_of": "2026-12-25",
      "days_elapsed": 5,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    }
  ],
  "sources": [
    {
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "fetched_at": "2026-12-25T18:32:07Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-17T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-25T18:32:07Z",
      "record_count": 74,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-23T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-25T18:32:07Z",
      "record_count": 68,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-12-16T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-25T18:32:07Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-28T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:3f6d6fcd-e9f9-42c8-bfa2-bb2cfc9ed258",
      "item_id": "openfda_label:3f6d6fcd-e9f9-42c8-bfa2-bb2cfc9ed258",
      "source_name": "FDA labels",
      "title": "Cibinqo (ABROCITINIB)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3f6d6fcd-e9f9-42c8-bfa2-bb2cfc9ed258",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-23T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:6b2f9446-fb23-4741-b73a-5a2f993733c3",
      "item_id": "openfda_label:6b2f9446-fb23-4741-b73a-5a2f993733c3",
      "source_name": "FDA labels",
      "title": "Litfulo (RITLECITINIB)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6b2f9446-fb23-4741-b73a-5a2f993733c3",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-23T00:00:00Z",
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
      "published_at": "2026-12-23T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:84277e2c-370c-4510-92bc-ef33a4a0f508",
      "item_id": "openfda_label:84277e2c-370c-4510-92bc-ef33a4a0f508",
      "source_name": "FDA labels",
      "title": "LAMOTRIGINE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=84277e2c-370c-4510-92bc-ef33a4a0f508",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-23T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:a6cbd5de-8ae5-49e3-b89b-e35536b115d8",
      "item_id": "openfda_label:a6cbd5de-8ae5-49e3-b89b-e35536b115d8",
      "source_name": "FDA labels",
      "title": "TRAMADOL HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a6cbd5de-8ae5-49e3-b89b-e35536b115d8",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-23T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
    {
      "item_id": "federal_register:2026-26235",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-28T00:00:00Z",
      "title": "Agency Information Collection Activities: Submission to OMB for Review and Approval, Public Comment Request: The National Health Service Corps Loan Repayment Programs OMB No. 0915-0127-Revision",
      "summary": "In compliance with the Paperwork Reduction Act of 1995, HRSA submitted an Information Collection Request (ICR) to the Office of Management and Budget (OMB) for review and approval. Comments submitted during the first public review of this ICR will be provided to OMB. OMB will",
      "source_url": "https://www.federalregister.gov/documents/2026/12/28/2026-26235/agency-information-collection-activities-submission-to-omb-for-review-and-approval-public-comment",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-26282",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-28T00:00:00Z",
      "title": "Agency Information Collection Activities: Submission for OMB Review, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA) federal agencies are also required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/28/2026-26282/agency-information-collection-activities-submission-for-omb-review-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-26283",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-28T00:00:00Z",
      "title": "Agency Information Collection Activities: Submission for OMB Review, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/28/2026-26283/agency-information-collection-activities-submission-for-omb-review-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-26306",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-28T00:00:00Z",
      "title": "Agency Information Collection Activities: Submission for OMB Review, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/28/2026-26306/agency-information-collection-activities-submission-for-omb-review-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-26324",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-28T00:00:00Z",
      "title": "Recommendations To Reduce the Risk of Transfusion-Transmitted Malaria, Guidance for Industry, Availability",
      "summary": "The Food and Drug Administration (FDA or Agency) is announcing the availability of a final guidance titled \"Recommendations to Reduce the Risk of Transfusion-Transmitted Malaria.\" The guidance document provides blood establishments that collect blood and blood components with",
      "source_url": "https://www.federalregister.gov/documents/2026/12/28/2026-26324/recommendations-to-reduce-the-risk-of-transfusion-transmitted-malaria-guidance-for-industry",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Infection",
      "code_label": "ICD-10 B54 Unspecified malaria"
    },
    {
      "item_id": "federal_register:2026-26329",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-28T00:00:00Z",
      "title": "Agency Information Collection Activities: Submission for OMB Review, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/28/2026-26329/agency-information-collection-activities-submission-for-omb-review-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-26355",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-28T00:00:00Z",
      "title": "Agency Forms Undergoing Paperwork Reduction Act Review",
      "summary": "Federal Register document.",
      "source_url": "https://www.federalregister.gov/documents/2026/12/28/2026-26355/agency-forms-undergoing-paperwork-reduction-act-review",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-26196",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Reducing Bureaucracy and Burden for the Repatriation of Mentally Ill Nationals",
      "summary": "This rule, Reducing Bureaucracy and Burden for the Repatriation of Mentally Ill Nationals, removes the Care and Treatment of Mentally Ill Nationals of the United States, Returned from Foreign Countries regulations to streamline regulations and to renumber the regulations under a",
      "source_url": "https://www.federalregister.gov/documents/2026/12/23/2026-26196/reducing-bureaucracy-and-burden-for-the-repatriation-of-mentally-ill-nationals",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-26199",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Further Reducing Bureaucracy and Burden From the Administration for Native Americans",
      "summary": "The Department of Health and Human Services, Administration for Children and Families further amends the Native American Programs Act regulations to streamline the part.",
      "source_url": "https://www.federalregister.gov/documents/2026/12/23/2026-26199/further-reducing-bureaucracy-and-burden-from-the-administration-for-native-americans",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-26219",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "HHS Enforcement Discretion Policy Regarding 503A Compounding by Pharmacies Using Certain Peptide Bulk Drug Substances, Availability",
      "summary": "The Department of Health and Human Services (HHS or we) is announcing the availability of a final enforcement discretion policy entitled \"HHS Enforcement Discretion Policy Regarding 503A Compounding by Pharmacies Using Certain Peptide Bulk Drug Substances.\"",
      "source_url": "https://www.federalregister.gov/documents/2026/12/23/2026-26219/hhs-enforcement-discretion-policy-regarding-503a-compounding-by-pharmacies-using-certain-peptide",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-26226",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Medical Devices, General and Plastic Surgery Devices, Classification of the Anal Fistula Closure Device",
      "summary": "The Food and Drug Administration (FDA) is classifying the anal fistula closure device into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified language for classification of the anal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/23/2026-26226/medical-devices-general-and-plastic-surgery-devices-classification-of-the-anal-fistula-closure",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:0230000a-7549-4547-bd73-4dd57fae9c6b",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "CIPROFLOXACIN",
      "summary": "INDICATIONS AND USAGE Ciprofloxacin ophthalmic solution is indicated for the treatment of infections caused by susceptible strains of the designated microorganisms in the conditions listed below: Corneal Ulcers: Pseudomonas aeruginosa Serratia marcescens * Staphylococcus aureus",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0230000a-7549-4547-bd73-4dd57fae9c6b",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 2551 ciprofloxacin"
    },
    {
      "item_id": "openfda_label:0c0790ec-effd-4d8a-9874-8ca0b31e54d0",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Lidocaine Hydrochloride (LIDOCAINE)",
      "summary": "Indications and Usage Lidocaine Hydrochloride Injection, USP is indicated for production of local or regional anesthesia by infiltration techniques such as percutaneous injection and intravenous regional anesthesia by peripheral nerve block techniques such as brachial plexus and",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c0790ec-effd-4d8a-9874-8ca0b31e54d0",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 6387 lidocaine"
    },
    {
      "item_id": "openfda_label:10b8bf71-4311-41e8-a891-bab8bc86863f",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "DOXYCYCLINE HYCLATE",
      "summary": "INDICATIONS AND USAGE To reduce the development of drug-resistant bacteria and maintain effectiveness of doxycycline hyclate and other antibacterial drugs, doxycycline hyclate should be used only to treat or prevent infections that are proven or strongly suspected to be caused",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10b8bf71-4311-41e8-a891-bab8bc86863f",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 3640 doxycycline"
    },
    {
      "item_id": "openfda_label:2ef668c8-7279-4f61-b6af-9c4ccb3b90d0",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Metoprolol Succinate (METOPROLOL SUCCINATE ER TABLETS)",
      "summary": "1 INDICATIONS AND USAGE Metoprolol succinate, is a beta-adrenergic blocker indicated for the treatment of: • Hypertension, to lower blood pressure. Lowering blood pressure reduces the risk of fatal and non-fatal cardiovascular events, primarily strokes and myocardial",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2ef668c8-7279-4f61-b6af-9c4ccb3b90d0",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I50.9 Heart failure unspecified. I10 Essential hypertension. RxNorm 6918 metoprolol"
    },
    {
      "item_id": "openfda_label:2f7730bb-74ac-488b-965a-7dcdaac9d6e4",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Metoprolol Succinate (METOPROLOL SUCCINATE ER TABLETS)",
      "summary": "1 INDICATIONS AND USAGE Metoprolol succinate, is a beta-adrenergic blocker indicated for the treatment of: • Hypertension, to lower blood pressure. Lowering blood pressure reduces the risk of fatal and non-fatal cardiovascular events, primarily strokes and myocardial",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2f7730bb-74ac-488b-965a-7dcdaac9d6e4",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I50.9 Heart failure unspecified. I10 Essential hypertension. RxNorm 6918 metoprolol"
    },
    {
      "item_id": "openfda_label:3f6d6fcd-e9f9-42c8-bfa2-bb2cfc9ed258",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Cibinqo (ABROCITINIB)",
      "summary": "WARNING: SERIOUS INFECTIONS, MORTALITY, MALIGNANCY, MAJOR ADVERSE CARDIOVASCULAR EVENTS, and THROMBOSIS WARNING: SERIOUS INFECTIONS, MORTALITY, MALIGNANCY, MAJOR ADVERSE CARDIOVASCULAR EVENTS (MACE), and THROMBOSIS See full prescribing information for complete boxed warning. •",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3f6d6fcd-e9f9-42c8-bfa2-bb2cfc9ed258",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:5be12ac8-fd68-43ec-b507-0b1cd6db0533",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "ZINC CHLORIDE",
      "summary": "INDICATIONS AND USAGE Zinc Chloride Injection, USP is indicated for use as a supplement to intravenous solutions given for total parenteral nutrition. Administration helps to maintain zinc serum levels and to prevent depletion of endogenous stores, and subsequent deficiency",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5be12ac8-fd68-43ec-b507-0b1cd6db0533",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:66085e17-e3f2-4196-8c81-87448e804b0c",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "STEQEYMA (USTEKINUMAB-STBA)",
      "summary": "1. INDICATIONS AND USAGE STEQEYMA is a human interleukin-12 and -23 antagonist indicated for the treatment of: Moderate to severe plaque psoriasis in adult and pediatric patients 6 years of age and older who are candidates for phototherapy or systemic therapy. ( 1.1 ) Active",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=66085e17-e3f2-4196-8c81-87448e804b0c",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Skin",
      "code_label": "ICD-10 L40.9 Psoriasis unspecified. RxNorm 847083 ustekinumab"
    },
    {
      "item_id": "openfda_label:6b2f9446-fb23-4741-b73a-5a2f993733c3",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Litfulo (RITLECITINIB)",
      "summary": "WARNING: SERIOUS INFECTIONS, MORTALITY, MALIGNANCY, MAJOR ADVERSE CARDIOVASCULAR EVENTS (MACE), and THROMBOSIS WARNING: SERIOUS INFECTIONS, MORTALITY, MALIGNANCY, MAJOR ADVERSE CARDIOVASCULAR EVENTS (MACE), and THROMBOSIS See full prescribing information for complete boxed",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6b2f9446-fb23-4741-b73a-5a2f993733c3",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 3008 cyclosporine"
    },
    {
      "item_id": "openfda_label:6c3408ac-d401-4925-8a03-26591afbc240",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "MEKTOVI (BINIMETINIB)",
      "summary": "1 INDICATIONS AND USAGE MEKTOVI is a kinase inhibitor indicated: • in combination with encorafenib, for the treatment of patients with unresectable or metastatic melanoma with a BRAF V600E or V600K mutation, as detected by an FDA-approved test. ( 1.1 , 2.1 ) • in combination",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6c3408ac-d401-4925-8a03-26591afbc240",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Cancer",
      "code_label": "ICD-10 C34.90 Malignant neoplasm of unspecified part of unspecified bronchus or lung. C43.9 Malignant melanoma of skin unspecified"
    },
    {
      "item_id": "openfda_label:7d655d6d-01da-488c-bd4e-c7fbe0ace38c",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "TESTOSTERONE GEL, 1%",
      "summary": "WARNING: SECONDARY EXPOSURE TO TESTOSTERONE Virilization has been reported in children who were secondarily exposed to testosterone gel [see Warnings and Precautions ( 5.2 ) and Adverse Reactions ( 6.2 )] . Children should avoid contact with unwashed or unclothed application",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7d655d6d-01da-488c-bd4e-c7fbe0ace38c",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 10379 testosterone"
    },
    {
      "item_id": "openfda_label:84277e2c-370c-4510-92bc-ef33a4a0f508",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "LAMOTRIGINE",
      "summary": "WARNING: SERIOUS SKIN RASHES WARNING: SERIOUS SKIN RASHES See full prescribing information for complete boxed warning. Cases of life-threatening serious rashes, including Stevens-Johnson syndrome and toxic epidermal necrolysis, and/or rash-related death have been caused by",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=84277e2c-370c-4510-92bc-ef33a4a0f508",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F31.9 Bipolar disorder unspecified. G40.909 Epilepsy unspecified not intractable without status epilepticus. RxNorm 2002 carbamazepine. RxNorm 28439 lamotrigine. RxNorm 8183 phenytoin"
    },
    {
      "item_id": "openfda_label:8f54d5a3-169f-48dd-9250-2c176d2bd9ad",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "ISOSORBIDE DINITRATE AND HYDRALAZINE HYDROCHLORIDE",
      "summary": "1 INDICATIONS AND USAGE Isosorbide dinitrate and hydralazine hydrochloride tablets is a combination of isosorbide dinitrate, a nitrate vasodilator, and hydralazine hydrochloride, an arteriolar vasodilator, indicated for: ● the treatment of heart failure as an adjunct therapy to",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8f54d5a3-169f-48dd-9250-2c176d2bd9ad",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I50.9 Heart failure unspecified. RxNorm 5470 hydralazine"
    },
    {
      "item_id": "openfda_label:99cc8f5f-b947-4ddc-99b6-1e4cef09b717",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "TIZANIDINE HYDROCHLORIDE",
      "summary": "1 INDICATIONS AND USAGE Tizanidine hydrochloride is indicated for the treatment of spasticity in adults. Tizanidine hydrochloride is a central alpha-2-adrenergic agonist indicated for the treatment of spasticity. ( 1 )",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=99cc8f5f-b947-4ddc-99b6-1e4cef09b717",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:a6cbd5de-8ae5-49e3-b89b-e35536b115d8",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "TRAMADOL HYDROCHLORIDE",
      "summary": "WARNING: SERIOUS AND LIFE-THREATENING RISKS FROM USE OF TRAMADOL HYDROCHLORIDE TABLETS ADDICTION, ABUSE AND MISUSE Because the use of tramadol hydrochloride tablets exposes patients and other users to the risks of opioid addiction, abuse, and misuse, which can lead to overdose",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a6cbd5de-8ae5-49e3-b89b-e35536b115d8",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 10689 tramadol"
    },
    {
      "item_id": "openfda_label:a8f14231-5d43-46f7-ba1f-d6de8162d5e7",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "CEPHALEXIN",
      "summary": "1 INDICATIONS AND USAGE Cephalexin is a cephalosporin antibacterial drug indicated for the treatment of the following infections caused by susceptible isolates of designated bacteria in adults and pediatric patients aged one year and older: • Respiratory tract infection ( 1.1 )",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a8f14231-5d43-46f7-ba1f-d6de8162d5e7",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:afa6c1f5-0c8e-496f-930a-1ade1f69646b",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Metoprolol Succinate (METOPROLOL SUCCINATE ER TABLETS)",
      "summary": "1 INDICATIONS AND USAGE Metoprolol succinate, is a beta-adrenergic blocker indicated for the treatment of: • Hypertension, to lower blood pressure. Lowering blood pressure reduces the risk of fatal and non-fatal cardiovascular events, primarily strokes and myocardial",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=afa6c1f5-0c8e-496f-930a-1ade1f69646b",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I50.9 Heart failure unspecified. I10 Essential hypertension. RxNorm 6918 metoprolol"
    },
    {
      "item_id": "openfda_label:cbb90042-1753-4d84-84e3-76d6be8292d0",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "TERIPARATIDE",
      "summary": "1 INDICATIONS AND USAGE Teriparatide injection is indicated: For the treatment of postmenopausal women with osteoporosis at high risk for fracture (defined herein as having a history of osteoporotic fracture or multiple risk factors for fracture) or who have failed or are",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cbb90042-1753-4d84-84e3-76d6be8292d0",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Bone and joint",
      "code_label": "ICD-10 M81.0 Age-related osteoporosis without current pathological fracture. RxNorm 32915 teriparatide"
    },
    {
      "item_id": "federal_register:2026-25984",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-22T00:00:00Z",
      "title": "Proposed Data Collection Submitted for Public Comment and Recommendations",
      "summary": "The Centers for Disease Control and Prevention (CDC), as part of its continuing effort to reduce public burden and maximize the utility of government information, invites the general public and other federal agencies the opportunity to comment on a proposed information",
      "source_url": "https://www.federalregister.gov/documents/2026/12/22/2026-25984/proposed-data-collection-submitted-for-public-comment-and-recommendations",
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
      "item_count": 12
    },
    {
      "area": "Infection",
      "item_count": 6
    },
    {
      "area": "Cancer",
      "item_count": 4
    },
    {
      "area": "Brain and nerves",
      "item_count": 3
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 3
    },
    {
      "area": "Bone and joint",
      "item_count": 1
    },
    {
      "area": "Kidney",
      "item_count": 1
    },
    {
      "area": "Skin",
      "item_count": 1
    },
    {
      "area": "Not coded",
      "item_count": 215
    }
  ],
  "weekly": [
    {
      "week_start": "2026-09-07",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 0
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
      "item_count": 0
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
      "item_count": 0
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
      "item_count": 2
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
      "item_count": 0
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
      "item_count": 0
    },
    {
      "week_start": "2026-11-09",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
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
      "item_count": 1
    },
    {
      "week_start": "2026-11-16",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 0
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
      "item_count": 5
    },
    {
      "week_start": "2026-11-23",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 5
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
      "item_count": 0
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
      "item_count": 14
    },
    {
      "week_start": "2026-12-07",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 5
    },
    {
      "week_start": "2026-12-07",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
    },
    {
      "week_start": "2026-12-07",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 4
    },
    {
      "week_start": "2026-12-07",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 14
    },
    {
      "week_start": "2026-12-14",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 4
    },
    {
      "week_start": "2026-12-14",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 2
    },
    {
      "week_start": "2026-12-14",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 29
    },
    {
      "week_start": "2026-12-14",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 17
    },
    {
      "week_start": "2026-12-21",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 0
    },
    {
      "week_start": "2026-12-21",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 72
    },
    {
      "week_start": "2026-12-21",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 0
    },
    {
      "week_start": "2026-12-21",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 23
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
      "item_count": 74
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
  "generated_at": "2026-12-25T18:32:07Z"
};
