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
      "as_of": "2026-12-30",
      "days_elapsed": 3,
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
      "current_value": 118.0,
      "target_value": 48.0,
      "current_label": "118 hours",
      "target_label": "48 hours",
      "progress_ratio": 0.4067796610169492,
      "pace_ratio": null,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 2,
      "as_of": "2026-12-30",
      "days_elapsed": 3,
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
      "current_value": 0.38645418326693226,
      "target_value": 0.4,
      "current_label": "38.6%",
      "target_label": "40%",
      "progress_ratio": 0.9661354581673306,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 3,
      "as_of": "2026-12-30",
      "days_elapsed": 3,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    },
    {
      "goal_id": "high_impact_week",
      "label": "High-impact changes this week",
      "detail": "Example target. Boxed warnings, CDC recommendations, Class I recalls, and FDA guidance notices published this week. Pace line is day 3 of 7.",
      "unit": "count",
      "metric_kind": "pace",
      "direction": "higher",
      "current_value": 4.0,
      "target_value": 4.0,
      "current_label": "4",
      "target_label": "4",
      "progress_ratio": 1.0,
      "pace_ratio": 0.42857142857142855,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 4,
      "as_of": "2026-12-30",
      "days_elapsed": 3,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    }
  ],
  "sources": [
    {
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "fetched_at": "2026-12-30T23:18:31Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-29T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-30T23:18:31Z",
      "record_count": 63,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-29T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-30T23:18:31Z",
      "record_count": 68,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-12-16T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-30T23:18:31Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-29T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:05888fb4-e7a9-4dbd-9011-d4c28c17eb33",
      "item_id": "openfda_label:05888fb4-e7a9-4dbd-9011-d4c28c17eb33",
      "source_name": "FDA labels",
      "title": "RIOCIGUAT",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05888fb4-e7a9-4dbd-9011-d4c28c17eb33",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-28T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:373ba08b-33ad-49fc-28a7-928e89a65314",
      "item_id": "openfda_label:373ba08b-33ad-49fc-28a7-928e89a65314",
      "source_name": "FDA labels",
      "title": "METOCLOPRAMIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=373ba08b-33ad-49fc-28a7-928e89a65314",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-28T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:ee3b5bbe-4013-4682-b6ee-db86e7788077",
      "item_id": "openfda_label:ee3b5bbe-4013-4682-b6ee-db86e7788077",
      "source_name": "FDA labels",
      "title": "BUPIVACAINE HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee3b5bbe-4013-4682-b6ee-db86e7788077",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-25T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:3b19e1e4-1a28-4515-ac20-cc4a9b2d45e6",
      "item_id": "openfda_label:3b19e1e4-1a28-4515-ac20-cc4a9b2d45e6",
      "source_name": "FDA labels",
      "title": "HOUSE DUST MITE, DERMATOPHAGOIDES FARINAE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3b19e1e4-1a28-4515-ac20-cc4a9b2d45e6",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-24T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:60d5a132-9cfc-48e2-aa71-1949aeb255c3",
      "item_id": "openfda_label:60d5a132-9cfc-48e2-aa71-1949aeb255c3",
      "source_name": "FDA labels",
      "title": "MIDODRINE HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=60d5a132-9cfc-48e2-aa71-1949aeb255c3",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-24T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
    {
      "item_id": "cdc_mmwr:767391",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "Injuries and Deaths Related to Pedal Bicycles, Electric Bicycles, and Electric Scooters - Washington, 2020 - 2025",
      "summary": "This report describes an analysis of trends in e-scooter-related and bike-related deaths and injuries.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7550a1.htm?s_cid=OS_mm750a1_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:767392",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "Emergency Department Visits Related to Anxiety and Depression - United States, 2022 - 2025",
      "summary": "This report describes proportions of anxiety-related and depression-related ED visits during January 2022 - December 2025.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7550a2.htm?s_cid=OS_mm750a2_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:767393",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "QuickStats: Percentage of Adults Aged ≥18 Years with Any Difficulty Seeing Even When Wearing Glasses or Contact Lenses, by Age Group - United States, 2025",
      "summary": "This report describes the percentage of adults with vision difficulties.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7550a3.htm?s_cid=OS_mm750a3_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-26383",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "Chemistry, Manufacturing, and Controls Requirements for Investigational Allergenic Products Used To Diagnose or Treat Food Allergy, Draft Guidance for Industry, Availability",
      "summary": "The Food and Drug Administration (FDA or Agency) is announcing the availability of a draft guidance document titled \"Chemistry, Manufacturing, and Controls Requirements for Investigational Allergenic Products Used to Diagnose or Treat Food Allergy.\" The draft guidance document",
      "source_url": "https://www.federalregister.gov/documents/2026/12/29/2026-26383/chemistry-manufacturing-and-controls-requirements-for-investigational-allergenic-products-used-to",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:c759668b-5cf1-b237-00c8-a5e4733b6f4c",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "E-Z-Disk (BARIUM SULFATE)",
      "summary": "1 INDICATIONS AND USAGE E-Z-DISK is indicated for the evaluation of esophageal patency in adults and pediatric patients aged 12 years and older. E-Z-DISK is a radiographic contrast agent indicated for the evaluation of esophageal patency in adults and pediatric patients aged 12",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c759668b-5cf1-b237-00c8-a5e4733b6f4c",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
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
      "item_id": "openfda_label:05888fb4-e7a9-4dbd-9011-d4c28c17eb33",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-28T00:00:00Z",
      "title": "RIOCIGUAT",
      "summary": "WARNING: EMBRYO-FETAL TOXICITY Riociguat tablets are contraindicated for use during pregnancy because it may cause fetal harm based on animal data [see Contraindications ( 4.1 ), Warnings and Precautions ( 5.1 ) and Use in Specific Populations ( 8.1 )]. Exclude pregnancy prior",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05888fb4-e7a9-4dbd-9011-d4c28c17eb33",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Heart and vessels",
      "code_label": "ICD-10 I27.20 Pulmonary hypertension unspecified"
    },
    {
      "item_id": "openfda_label:373ba08b-33ad-49fc-28a7-928e89a65314",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-28T00:00:00Z",
      "title": "METOCLOPRAMIDE",
      "summary": "WARNING: TARDIVE DYSKINESIA Treatment with metoclopramide can cause tardive dyskinesia, a serious movement disorder that is often irreversible. The risk of developing tardive dyskinesia increases with duration of treatment and total cumulative dose. Metoclopramide therapy should",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=373ba08b-33ad-49fc-28a7-928e89a65314",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 6915 metoclopramide"
    },
    {
      "item_id": "openfda_label:1119f82c-0441-4c4f-8423-4518d0d1f060",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-26T00:00:00Z",
      "title": "NITROGEN NF (NITROGEN)",
      "summary": "Label updated in the openFDA drug label index.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1119f82c-0441-4c4f-8423-4518d0d1f060",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:a5403bef-c22d-4246-be7a-a198aa254001",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-26T00:00:00Z",
      "title": "NITROUS OXIDE",
      "summary": "Label updated in the openFDA drug label index.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a5403bef-c22d-4246-be7a-a198aa254001",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:b54cea1e-2c36-455b-b1a2-a5472d873726",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-26T00:00:00Z",
      "title": "MEDICAL AIR (OXYGEN)",
      "summary": "Label updated in the openFDA drug label index.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b54cea1e-2c36-455b-b1a2-a5472d873726",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:d37f56ac-23e7-4d6e-af85-f26a712ccef9",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-26T00:00:00Z",
      "title": "CARBON DIOXIDE",
      "summary": "Label updated in the openFDA drug label index.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d37f56ac-23e7-4d6e-af85-f26a712ccef9",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:6381549a-9c24-df1c-e063-6394a90a04a1",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-25T00:00:00Z",
      "title": "FORMOTEROL FUMARATE",
      "summary": "1 INDICATIONS AND USAGE Formoterol fumarate inhalation solution is a long-acting beta 2 -adrenergic agonist (beta 2 -agonist) indicated for: Long-term, twice daily (morning and evening) administration in the maintenance treatment of bronchoconstriction in patients with chronic",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6381549a-9c24-df1c-e063-6394a90a04a1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Lung",
      "code_label": "ICD-10 J44.9 Chronic obstructive pulmonary disease unspecified"
    },
    {
      "item_id": "openfda_label:6a7fa6c5-b550-46ac-99a3-5c49339e6dbd",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-25T00:00:00Z",
      "title": "LIDOCAINE HYDROCHLORIDE",
      "summary": "INDICATIONS AND USAGE Lidocaine hydrochloride injection is indicated for production of local or regional anesthesia by infiltration techniques such as percutaneous injection and by peripheral nerve block techniques such as brachial plexus and intercostal, when the accepted",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6a7fa6c5-b550-46ac-99a3-5c49339e6dbd",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 6387 lidocaine"
    },
    {
      "item_id": "openfda_label:ee3b5bbe-4013-4682-b6ee-db86e7788077",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-25T00:00:00Z",
      "title": "BUPIVACAINE HYDROCHLORIDE",
      "summary": "WARNING: RISK OF CARDIAC ARREST WITH USE OF BUPIVACAINE HYDROCHLORIDE IN OBSTETRICAL ANESTHESIA There have been reports of cardiac arrest with difficult resuscitation or death during use of bupivacaine hydrochloride for epidural anesthesia in obstetrical patients. In most cases,",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee3b5bbe-4013-4682-b6ee-db86e7788077",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:1482f8a2-c2c0-45a1-8e90-b427227f0b28",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "Short Ragweed (AMBROSIA ARTEMISIIFOLIA)",
      "summary": "INDICATIONS Studies have shown that properly performed an interpreted skin tests with ragweed pollen extract are useful in the diagnosis of allergy to ragweed pollen 7, 8, 20, 21 . Immunotherapy with the appropriate dosage of short ragweed pollen extract is effective in reducing",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1482f8a2-c2c0-45a1-8e90-b427227f0b28",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Lung",
      "code_label": "ICD-10 J45.909 Unspecified asthma uncomplicated"
    },
    {
      "item_id": "openfda_label:172776c0-909e-49ce-bfe1-cf154a9458ba",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "GABAPENTIN",
      "summary": "1 INDICATIONS AND USAGE Gabapentin is indicated for: Management of postherpetic neuralgia in adults Adjunctive therapy in the treatment of partial onset seizures, with and without secondary generalization, in adults and pediatric patients 3 years and older with epilepsy",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=172776c0-909e-49ce-bfe1-cf154a9458ba",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Brain and nerves",
      "code_label": "ICD-10 G40.909 Epilepsy unspecified not intractable without status epilepticus. RxNorm 25480 gabapentin"
    },
    {
      "item_id": "openfda_label:1c49ef5c-75bb-f9d4-e063-6394a90a951a",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "PENICILLIN V POTASSIUM",
      "summary": "INDICATIONS AND USAGE To reduce the development of drug-resistant bacteria and maintain the effectiveness of penicillin V potassium and other antibacterial drugs, penicillin V potassium should be used only to treat or prevent infections that are proven or strongly suspected to",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1c49ef5c-75bb-f9d4-e063-6394a90a951a",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:23eca2f8-3456-4a61-a8e1-ba84e0ba214d",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "VARENICLINE",
      "summary": "1 INDICATIONS AND USAGE Varenicline tablets are indicated for use as an aid to smoking-cessation treatment. Varenicline tablets are nicotinic receptor partial agonist indicated for use as an aid to smoking-cessation treatment. ( 1 and 2.1 )",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=23eca2f8-3456-4a61-a8e1-ba84e0ba214d",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 591622 varenicline"
    },
    {
      "item_id": "openfda_label:3b19e1e4-1a28-4515-ac20-cc4a9b2d45e6",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "HOUSE DUST MITE, DERMATOPHAGOIDES FARINAE",
      "summary": "WARNINGS This product is intended for use by physicians who are experienced in the administration of allergenic extracts or for use under the guidance of an allergy specialist. The initial dose must be based on skin testing as described in the dosage and administration section",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3b19e1e4-1a28-4515-ac20-cc4a9b2d45e6",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:54549d19-6311-4dbb-8622-fd3e5440551a",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "DOXAZOSIN",
      "summary": "1 INDICATIONS AND USAGE Doxazosin tablets are an alpha 1 adrenergic antagonist indicated for: Signs and symptoms of Benign Prostatic Hyperplasia (BPH) Treatment of HypertensionTreatment of Hypertension 1.1 Benign Prostatic Hyperplasia (BPH) Doxazosin tablets are indicated for",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=54549d19-6311-4dbb-8622-fd3e5440551a",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension"
    },
    {
      "item_id": "openfda_label:60d5a132-9cfc-48e2-aa71-1949aeb255c3",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "MIDODRINE HYDROCHLORIDE",
      "summary": "Warning: Because Midodrine hydrochloride can cause marked elevation of supine blood pressure, it should be used in patients whose lives are considerably impaired despite standard clinical care. The indication for use of Midodrine hydrochloride in the treatment of symptomatic",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=60d5a132-9cfc-48e2-aa71-1949aeb255c3",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:64a483f2-eb08-4993-84ce-9d8ddc757f2c",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "KETAMINE HYDROCHLORIDE",
      "summary": "1 INDICATIONS AND USAGE Ketamine hydrochloride injection is indicated: as the sole anesthetic agent for diagnostic and surgical procedures that do not require skeletal muscle relaxation. for the induction of anesthesia prior to the administration of other general anesthetic",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=64a483f2-eb08-4993-84ce-9d8ddc757f2c",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 6130 ketamine"
    },
    {
      "item_id": "openfda_label:6701af43-bf7d-45c4-a331-a18d16bd68f7",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "Bupropion Hydrochloride SR (BUPROPION HYDROCHLORIDE)",
      "summary": "WARNING: SUICIDAL THOUGHTS AND BEHAVIORS SUICIDALITY AND ANTIDEPRESSANT DRUGS Antidepressants increased the risk of suicidal thoughts and behavior in children, adolescents, and young adults in short-term trials. These trials did not show an increase in the risk of suicidal",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6701af43-bf7d-45c4-a331-a18d16bd68f7",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. R45.851 Suicidal ideations. RxNorm 42347 bupropion"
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
      "area": "Infection",
      "item_count": 6
    },
    {
      "area": "Brain and nerves",
      "item_count": 4
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 3
    },
    {
      "area": "Lung",
      "item_count": 3
    },
    {
      "area": "Cancer",
      "item_count": 1
    },
    {
      "area": "Kidney",
      "item_count": 1
    },
    {
      "area": "Not coded",
      "item_count": 210
    }
  ],
  "weekly": [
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
      "item_count": 0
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
      "item_count": 1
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
      "item_count": 13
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
      "item_count": 0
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
      "item_count": 60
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
    },
    {
      "week_start": "2026-12-28",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 3
    },
    {
      "week_start": "2026-12-28",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 3
    },
    {
      "week_start": "2026-12-28",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 0
    },
    {
      "week_start": "2026-12-28",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 8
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
  "generated_at": "2026-12-30T23:18:31Z"
};
