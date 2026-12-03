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
      "as_of": "2026-12-03",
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
      "current_value": 10.0,
      "target_value": 48.0,
      "current_label": "10 hours",
      "target_label": "48 hours",
      "progress_ratio": 4.8,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 2,
      "as_of": "2026-12-03",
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
      "current_value": 0.36046511627906974,
      "target_value": 0.4,
      "current_label": "36%",
      "target_label": "40%",
      "progress_ratio": 0.9011627906976744,
      "pace_ratio": null,
      "status": "at_risk",
      "status_label": "At risk",
      "sort_order": 3,
      "as_of": "2026-12-03",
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
      "as_of": "2026-12-03",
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
      "fetched_at": "2026-12-03T14:48:47Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-11-25T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-03T14:48:47Z",
      "record_count": 70,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-01T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-03T14:48:47Z",
      "record_count": 68,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-11-25T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-03T14:48:47Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-03T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:8df82f5a-aa0e-4f8c-bae1-2f32ede3d7b6",
      "item_id": "openfda_label:8df82f5a-aa0e-4f8c-bae1-2f32ede3d7b6",
      "source_name": "FDA labels",
      "title": "QUETIAPINE FUMARATE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8df82f5a-aa0e-4f8c-bae1-2f32ede3d7b6",
      "impact_reason": "Boxed warning",
      "published_at": "2026-11-27T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:adc4dd69-45f3-48fe-bf85-f014b384c38e",
      "item_id": "openfda_label:adc4dd69-45f3-48fe-bf85-f014b384c38e",
      "source_name": "FDA labels",
      "title": "LIDOCAINE HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adc4dd69-45f3-48fe-bf85-f014b384c38e",
      "impact_reason": "Boxed warning",
      "published_at": "2026-11-27T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:c4582bdf-5eda-438c-98b4-0517500501e8",
      "item_id": "openfda_label:c4582bdf-5eda-438c-98b4-0517500501e8",
      "source_name": "FDA labels",
      "title": "RISPERIDONE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c4582bdf-5eda-438c-98b4-0517500501e8",
      "impact_reason": "Boxed warning",
      "published_at": "2026-11-27T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:d40292ff-046c-4a04-b801-10768667951a",
      "item_id": "openfda_label:d40292ff-046c-4a04-b801-10768667951a",
      "source_name": "FDA labels",
      "title": "LAMIVUDINE AND ZIDOVUDINE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d40292ff-046c-4a04-b801-10768667951a",
      "impact_reason": "Boxed warning",
      "published_at": "2026-11-27T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:1b65d27e-5086-4a87-8387-c49f3d060978",
      "item_id": "openfda_label:1b65d27e-5086-4a87-8387-c49f3d060978",
      "source_name": "FDA labels",
      "title": "LITHIUM CARBONATE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1b65d27e-5086-4a87-8387-c49f3d060978",
      "impact_reason": "Boxed warning",
      "published_at": "2026-11-26T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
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
      "code_label": "RxNorm 3008 cyclosporine"
    },
    {
      "item_id": "federal_register:2026-24169",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-30T00:00:00Z",
      "title": "Agency Information Collection Activities, Proposed Collection, Current Good Manufacturing Practice and Related Regulations for Blood and Blood Components, Requirements for Donation Testing, Donor Notifications, and",
      "summary": "The Food and Drug Administration (FDA, Agency, or we) is announcing an opportunity for public comment on the proposed collection of certain information by the Agency. Under the Paperwork Reduction Act of 1995 (PRA), Federal Agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/11/30/2026-24169/agency-information-collection-activities-proposed-collection-current-good-manufacturing-practice-and",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24171",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-30T00:00:00Z",
      "title": "Agency Information Collection Activities, Submission for Office of Management and Budget Review, Comment Request, Third Party Disclosure and Recordkeeping Requirements for Reportable Food",
      "summary": "The Food and Drug Administration (FDA) is announcing that a proposed collection of information has been submitted to the Office of Management and Budget (OMB) for review and clearance under the Paperwork Reduction Act of 1995.",
      "source_url": "https://www.federalregister.gov/documents/2026/11/30/2026-24171/agency-information-collection-activities-submission-for-office-of-management-and-budget-review",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24213",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-30T00:00:00Z",
      "title": "Medical Devices, Gastroenterology-Urology Devices, Classification of the Gastrointestinal Capsule Endoscopy Analysis Software Device",
      "summary": "The Food and Drug Administration (FDA) is classifying the gastrointestinal capsule endoscopy analysis software device into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified language for",
      "source_url": "https://www.federalregister.gov/documents/2026/11/30/2026-24213/medical-devices-gastroenterology-urology-devices-classification-of-the-gastrointestinal-capsule",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24214",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-30T00:00:00Z",
      "title": "Medical Devices, Radiology Devices, Classification of the Post-Ablation Tissue Response Prediction Software",
      "summary": "The Food and Drug Administration (FDA) is classifying the post-ablation tissue response prediction software into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified language for",
      "source_url": "https://www.federalregister.gov/documents/2026/11/30/2026-24214/medical-devices-radiology-devices-classification-of-the-post-ablation-tissue-response-prediction",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24239",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-30T00:00:00Z",
      "title": "Further Reducing Bureaucracy and Burden in Part 1370",
      "summary": "The Department of Health and Human Services, Administration for Children and Families proposes to further remove and replace the Family Violence Prevention and Services Program regulations to streamline, reduce duplication with statutory language, and establish a regulatory",
      "source_url": "https://www.federalregister.gov/documents/2026/11/30/2026-24239/further-reducing-bureaucracy-and-burden-in-part-1370",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24284",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-30T00:00:00Z",
      "title": "Agency Forms Undergoing Paperwork Reduction Act Review",
      "summary": "Federal Register document.",
      "source_url": "https://www.federalregister.gov/documents/2026/11/30/2026-24284/agency-forms-undergoing-paperwork-reduction-act-review",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24021",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "Individualized Human Genome Editing Products: Considerations for BLA Submission and Postapproval Management, Draft Guidance for Industry, Extension of Comment Period",
      "summary": "The Food and Drug Administration (FDA or the Agency) is extending the comment period for the draft guidance for industry titled \"Individualized Human Genome Editing Products: Considerations for BLA Submission and Postapproval Management\" that appeared in the Federal Register of",
      "source_url": "https://www.federalregister.gov/documents/2026/11/27/2026-24021/individualized-human-genome-editing-products-considerations-for-bla-submission-and-postapproval",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24024",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "Agency Information Collection Activities: Submission for OMB Review, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/11/27/2026-24024/agency-information-collection-activities-submission-for-omb-review-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24026",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "Agency Information Collection Activities: Proposed Collection, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/11/27/2026-24026/agency-information-collection-activities-proposed-collection-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:0b6f6fbd-0292-4c48-a4ae-c24b5f0c8f74",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "METRONIDAZOLE",
      "summary": "INDICATIONS AND USAGE: Metronidazole topical cream is indicated for topical application in the treatment of inflammatory papules and pustules of rosacea.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0b6f6fbd-0292-4c48-a4ae-c24b5f0c8f74",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 6922 metronidazole"
    },
    {
      "item_id": "openfda_label:11034861-eef2-4996-8082-afc3c1769171",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "PREGABALIN",
      "summary": "1 INDICATIONS AND USAGE Pregabalin capsules are indicated for: Management of neuropathic pain associated with diabetic peripheral neuropathy Management of postherpetic neuralgia Adjunctive therapy for the treatment of partial-onset seizures in patients 1 month of age and older",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=11034861-eef2-4996-8082-afc3c1769171",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 187832 pregabalin"
    },
    {
      "item_id": "openfda_label:614490ce-a62c-4222-8e4b-ce802cf63028",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "LACOSAMIDE",
      "summary": "1 INDICATIONS AND USAGE Lacosamide oral solution is indicated for: Treatment of partial-onset seizures in patients 1 month of age and older ( 1.1 ) Adjunctive therapy in the treatment of primary generalized tonic-clonic seizures in patients 4 years of age and older ( 1.2 ) 1.1",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=614490ce-a62c-4222-8e4b-ce802cf63028",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:8df82f5a-aa0e-4f8c-bae1-2f32ede3d7b6",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "QUETIAPINE FUMARATE",
      "summary": "WARNING: INCREASED MORTALITY IN ELDERLY PATIENTS WITH DEMENTIA-RELATED PSYCHOSIS, and SUICIDAL THOUGHTS AND BEHAVIORS Increased Mortality in Elderly Patients with Dementia-Related Psychosis Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8df82f5a-aa0e-4f8c-bae1-2f32ede3d7b6",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F31.9 Bipolar disorder unspecified. R45.851 Suicidal ideations. RxNorm 51272 quetiapine"
    },
    {
      "item_id": "openfda_label:9786388d-ac8d-4646-9fe4-b33e8fda86b2",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "ATORVASTATIN CALCIUM",
      "summary": "1 INDICATIONS AND USAGE Atorvastatin calcium tablets are indicated: To reduce the risk of: Myocardial infarction (MI), stroke, revascularization procedures, and angina in adults with multiple risk factors for coronary heart disease (CHD) but without clinically evident CHD MI and",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9786388d-ac8d-4646-9fe4-b33e8fda86b2",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I21.9 Acute myocardial infarction unspecified. E11.9 Type 2 diabetes mellitus without complications. I50.9 Heart failure unspecified. RxNorm 83367 atorvastatin"
    },
    {
      "item_id": "openfda_label:adc4dd69-45f3-48fe-bf85-f014b384c38e",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "LIDOCAINE HYDROCHLORIDE",
      "summary": "WARNING: Life-threatening and fatal events in infants and young children Postmarketing cases of seizures, cardiopulmonary arrest, and death in patients under the age of 3 years have been reported with use of Lidocaine Hydrochloride Oral Topical Solution 2% (Viscous) when it was",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adc4dd69-45f3-48fe-bf85-f014b384c38e",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 6387 lidocaine"
    },
    {
      "item_id": "openfda_label:c4582bdf-5eda-438c-98b4-0517500501e8",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "RISPERIDONE",
      "summary": "WARNING: INCREASED MORTALITY IN ELDERLY PATIENTS WITH DEMENTIA-RELATED PSYCHOSIS Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at an increased risk of death. Risperidone is not approved for the treatment of patients with dementia-related",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c4582bdf-5eda-438c-98b4-0517500501e8",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 6448 lithium. RxNorm 35636 risperidone. RxNorm 40254 valproate"
    },
    {
      "item_id": "openfda_label:d40292ff-046c-4a04-b801-10768667951a",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-27T00:00:00Z",
      "title": "LAMIVUDINE AND ZIDOVUDINE",
      "summary": "WARNING: HEMATOLOGIC TOXICITY, MYOPATHY, LACTIC ACIDOSIS AND SEVERE HEPATOMEGALY WITH STEATOSIS, and EXACERBATIONS OF HEPATITIS B Zidovudine, a component of lamivudine and zidovudine tablets, has been associated with hematologic toxicity including neutropenia and severe anemia,",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d40292ff-046c-4a04-b801-10768667951a",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:156ef8e9-b6e4-4512-865f-7139c90c8f9b",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-26T00:00:00Z",
      "title": "AMOXICILLIN",
      "summary": "1 INDICATIONS AND USAGE Adults and Pediatric Patients Upper Respiratory Tract Infections of the Ear, Nose, and Throat: Amoxicillin for Oral Suspension, USP is indicated in the treatment of infections due to susceptible (ONLY β-lactamase - negative) isolates of Streptococcus",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=156ef8e9-b6e4-4512-865f-7139c90c8f9b",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 723 amoxicillin"
    },
    {
      "item_id": "openfda_label:1b65d27e-5086-4a87-8387-c49f3d060978",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-26T00:00:00Z",
      "title": "LITHIUM CARBONATE",
      "summary": "WARNING Lithium toxicity is closely related to serum lithium levels, and can occur at doses close to therapeutic levels. Facilities for prompt and accurate serum lithium determinations should be available before initiating therapy (see DOSAGE AND ADMINISTRATION ).",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1b65d27e-5086-4a87-8387-c49f3d060978",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F31.9 Bipolar disorder unspecified. RxNorm 6448 lithium"
    },
    {
      "item_id": "openfda_label:44c5352d-89f8-4bd3-9479-1069304562ca",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-26T00:00:00Z",
      "title": "NADOLOL",
      "summary": "INDICATIONS AND USAGE Angina Pectoris Nadolol tablets are indicated for the long-term management of patients with angina pectoris. Hypertension Nadolol tablets are indicated for the treatment of hypertension, to lower blood pressure. Lowering blood pressure reduces the risk of",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=44c5352d-89f8-4bd3-9479-1069304562ca",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension"
    },
    {
      "item_id": "openfda_label:612acc23-545d-c813-e063-6294a90af5eb",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-26T00:00:00Z",
      "title": "SITAGLITPIN AND METFORMIN HYDROCHLORIDE 50 MG AND 500 MG",
      "summary": "WARNING: LACTIC ACIDOSIS See full prescribing information for complete boxed warning. Postmarketing cases of metformin-associated lactic acidosis have resulted in death, hypothermia, hypotension, and resistant bradyarrhythmias. Symptoms included malaise, myalgias, respiratory",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=612acc23-545d-c813-e063-6294a90af5eb",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 6809 metformin"
    },
    {
      "item_id": "openfda_label:6c1f7cd4-de56-45c1-a734-5e77b4aeb6f7",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-26T00:00:00Z",
      "title": "RYTARY (CARBIDOPA AND LEVODOPA)",
      "summary": "1 INDICATIONS AND USAGE RYTARY is indicated for the treatment of Parkinson's disease, post-encephalitic parkinsonism, and parkinsonism that may follow carbon monoxide intoxication or manganese intoxication. RYTARY is a combination of carbidopa (an aromatic amino acid",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6c1f7cd4-de56-45c1-a734-5e77b4aeb6f7",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 2019 carbidopa. RxNorm 6375 levodopa"
    }
  ],
  "areas": [
    {
      "area": "Mental health",
      "item_count": 10
    },
    {
      "area": "Heart and vessels",
      "item_count": 9
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 8
    },
    {
      "area": "Brain and nerves",
      "item_count": 1
    },
    {
      "area": "Cancer",
      "item_count": 1
    },
    {
      "area": "Infection",
      "item_count": 1
    },
    {
      "area": "Lung",
      "item_count": 1
    },
    {
      "area": "Not coded",
      "item_count": 227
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
      "item_count": 1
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
      "item_count": 4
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
      "item_count": 2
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
      "item_count": 12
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
      "item_count": 14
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
      "item_count": 69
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
      "item_count": 0
    },
    {
      "week_start": "2026-11-30",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 1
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
      "item_count": 13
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
      "item_count": 70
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
  "generated_at": "2026-12-03T14:48:47Z"
};
