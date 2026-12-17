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
      "as_of": "2026-12-17",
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
      "current_value": 29.0,
      "target_value": 48.0,
      "current_label": "29 hours",
      "target_label": "48 hours",
      "progress_ratio": 1.6551724137931034,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 2,
      "as_of": "2026-12-17",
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
      "current_value": 0.3643410852713178,
      "target_value": 0.4,
      "current_label": "36.4%",
      "target_label": "40%",
      "progress_ratio": 0.9108527131782945,
      "pace_ratio": null,
      "status": "at_risk",
      "status_label": "At risk",
      "sort_order": 3,
      "as_of": "2026-12-17",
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
      "current_value": 4.0,
      "target_value": 4.0,
      "current_label": "4",
      "target_label": "4",
      "progress_ratio": 1.0,
      "pace_ratio": 0.5714285714285714,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 4,
      "as_of": "2026-12-17",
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
      "fetched_at": "2026-12-17T17:48:58Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-15T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-17T17:48:58Z",
      "record_count": 72,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-16T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-17T17:48:58Z",
      "record_count": 66,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-12-09T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-17T17:48:58Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-17T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:192725e9-e83e-1a36-33f2-abee55792ab3",
      "item_id": "openfda_label:192725e9-e83e-1a36-33f2-abee55792ab3",
      "source_name": "FDA labels",
      "title": "Vueway (GADOPICLENOL)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=192725e9-e83e-1a36-33f2-abee55792ab3",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-16T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:ae8c18c9-3e7d-4515-b980-120025a88fc1",
      "item_id": "openfda_label:ae8c18c9-3e7d-4515-b980-120025a88fc1",
      "source_name": "FDA labels",
      "title": "ISOVUE 200 (IOPAMIDOL)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ae8c18c9-3e7d-4515-b980-120025a88fc1",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-15T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:11e230ba-9fc6-417c-b5c3-8d08dbad10fd",
      "item_id": "openfda_label:11e230ba-9fc6-417c-b5c3-8d08dbad10fd",
      "source_name": "FDA labels",
      "title": "DICLOFENAC SODIUM",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=11e230ba-9fc6-417c-b5c3-8d08dbad10fd",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-11T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:1d722dc2-7909-454e-b989-095677079044",
      "item_id": "openfda_label:1d722dc2-7909-454e-b989-095677079044",
      "source_name": "FDA labels",
      "title": "BUPROPION HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1d722dc2-7909-454e-b989-095677079044",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-11T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:2a13267f-c47f-4791-a8f9-4bbb5c804027",
      "item_id": "openfda_label:2a13267f-c47f-4791-a8f9-4bbb5c804027",
      "source_name": "FDA labels",
      "title": "BUPROPION HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2a13267f-c47f-4791-a8f9-4bbb5c804027",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-11T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
    {
      "item_id": "federal_register:2026-25628",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-17T00:00:00Z",
      "title": "Medical Devices, Dental Devices, Classification of the Dental Image Analyzer",
      "summary": "The Food and Drug Administration (FDA) is classifying the dental image analyzer into class II (special controls). The special controls that apply to the device type are identified in this order and will be part of the codified language for classification of the dental image",
      "source_url": "https://www.federalregister.gov/documents/2026/12/17/2026-25628/medical-devices-dental-devices-classification-of-the-dental-image-analyzer",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25662",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-17T00:00:00Z",
      "title": "Medical Devices, Clinical Chemistry and Clinical Toxicology Devices, Classification of the Integrated Continuous Glucose Monitoring System With Sensor Containing Dexamethasone (or One of Its Ester Forms)",
      "summary": "The Food and Drug Administration (FDA) is classifying the integrated continuous glucose monitoring system with sensor containing dexamethasone (or one of its ester forms) into class II (special controls). The special controls that apply to the device type are identified in this",
      "source_url": "https://www.federalregister.gov/documents/2026/12/17/2026-25662/medical-devices-clinical-chemistry-and-clinical-toxicology-devices-classification-of-the-integrated",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 3264 dexamethasone"
    },
    {
      "item_id": "federal_register:2026-25665",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-17T00:00:00Z",
      "title": "Medical Devices, Exemptions From Premarket Notification: Class II Devices",
      "summary": "The Food and Drug Administration (FDA) is publishing a notice setting forth its final determination to exempt a list of class II devices published in a February 6, 2026, Federal Register notice from premarket notification requirements, subject to certain limitations. These",
      "source_url": "https://www.federalregister.gov/documents/2026/12/17/2026-25665/medical-devices-exemptions-from-premarket-notification-class-ii-devices",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25548",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-16T00:00:00Z",
      "title": "Medicare Program, Renewal of the Medicare Evidence Development & Coverage Advisory Committee (MEDCAC)",
      "summary": "This notice announces the renewal of the Medicare Evidence Development & Coverage Advisory Committee (MEDCAC).",
      "source_url": "https://www.federalregister.gov/documents/2026/12/16/2026-25548/medicare-program-renewal-of-the-medicare-evidence-development-and-coverage-advisory-committee-medcac",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25589",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-16T00:00:00Z",
      "title": "Compliance Policy Regarding Premarket and Other Requirements for Certain NIOSH Approved Air-Purifying Respirators, Guidance for Industry and Food and Drug Administration Staff, Availability",
      "summary": "The Food and Drug Administration (FDA or Agency) is announcing the availability of a final guidance titled \"Compliance Policy Regarding Premarket and Other Requirements for Certain NIOSH Approved Air-Purifying Respirators.\" This guidance document provides a compliance policy for",
      "source_url": "https://www.federalregister.gov/documents/2026/12/16/2026-25589/compliance-policy-regarding-premarket-and-other-requirements-for-certain-niosh-approved",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25598",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-16T00:00:00Z",
      "title": "Stability Considerations for Drug Substances, Drug Products, and Associated Labeling Statements, Draft Guidance for Industry, Availability",
      "summary": "The Food and Drug Administration (FDA or Agency) is announcing the availability of a draft guidance for industry titled \"Stability Considerations for Drug Substances, Drug Products, and Associated Labeling Statements.\" This draft guidance discusses stability considerations for",
      "source_url": "https://www.federalregister.gov/documents/2026/12/16/2026-25598/stability-considerations-for-drug-substances-drug-products-and-associated-labeling-statements-draft",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25613",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-16T00:00:00Z",
      "title": "Agency Information Collection Activities: Submission for OMB Review, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/16/2026-25613/agency-information-collection-activities-submission-for-omb-review-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25627",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-16T00:00:00Z",
      "title": "Agency Information Collection Activities: Proposed Collection, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/16/2026-25627/agency-information-collection-activities-proposed-collection-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:192725e9-e83e-1a36-33f2-abee55792ab3",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-16T00:00:00Z",
      "title": "Vueway (GADOPICLENOL)",
      "summary": "WARNING: RISK ASSOCIATED WITH INTRATHECAL USE and NEPHROGENIC SYSTEMIC FIBROSIS Risk Associated with Intrathecal Use Intrathecal administration of gadolinium-based contrast agents (GBCAs) can cause serious adverse reactions including death, coma, encephalopathy, and seizures.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=192725e9-e83e-1a36-33f2-abee55792ab3",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:767114",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "Surveillance Summaries: Cryptosporidiosis Outbreak Transmission Patterns - United States, 2018 - 2024",
      "summary": "This report describes cryptosporidiosis outbreaks and primary transmission patterns in the United States during 2018 - 2024.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/ss/ss7509a1.htm?s_cid=OS_ss7509a1_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25439",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "Amendments to the Final Rule Regarding the List of Bulk Drug Substances That Can Be Used To Compound Drug Products in Accordance With Section 503A of the Federal Food, Drug, and Cosmetic Act",
      "summary": "The Food and Drug Administration (FDA, the Agency, or we) is proposing to amend the list of bulk drug substances that can be used in compounding under section 503A of the Federal Food, Drug, and Cosmetic Act (FD&C Act) (the 503A Bulks List). Based on the results of FDA's",
      "source_url": "https://www.federalregister.gov/documents/2026/12/15/2026-25439/amendments-to-the-final-rule-regarding-the-list-of-bulk-drug-substances-that-can-be-used-to-compound",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25440",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "Submission for Office of Management and Budget Review, U.S. Repatriation Forms",
      "summary": "The Administration for Children and Families (ACF) is requesting a 3-year extension of the U.S. Repatriation Program forms (Office of Management and Budget #: 0970-0474, expiration January 31, 2027). There are several changes requested to the thirteen forms. Burden estimates",
      "source_url": "https://www.federalregister.gov/documents/2026/12/15/2026-25440/submission-for-office-of-management-and-budget-review-us-repatriation-forms",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25481",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "Agency Information Collection Activities Comment Request",
      "summary": "Federal Register document.",
      "source_url": "https://www.federalregister.gov/documents/2026/12/15/2026-25481/agency-information-collection-activities-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25493",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "Agency Information Collection Activities: Submission for OMB Review, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/15/2026-25493/agency-information-collection-activities-submission-for-omb-review-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:11e893d2-0183-4581-b908-c8b7302c7edb",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "ISOVUE-M (IOPAMIDOL)",
      "summary": "1 INDICATIONS AND USAGE ISOVUE-M is indicated for: Lumbar and thoracic myelography, and computed tomography (CT) myelography in adults and pediatric patients aged 2 years and older Cervical and total columnar myelography and CT myelography in adults CT cisternography in adults",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=11e893d2-0183-4581-b908-c8b7302c7edb",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:ae8c18c9-3e7d-4515-b980-120025a88fc1",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "ISOVUE 200 (IOPAMIDOL)",
      "summary": "WARNING: RISKS ASSOCIATED WITH INTRATHECAL ADMINISTRATION Intrathecal administration of ISOVUE and ISOVUE READI, even if inadvertent, can cause death, convulsions, cerebral hemorrhage, coma, paralysis, arachnoiditis, acute renal failure, cardiac arrest, seizures, rhabdomyolysis,",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ae8c18c9-3e7d-4515-b980-120025a88fc1",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:cfbb53d4-b868-4a28-8436-f9112eb01c39",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "Depo-Testosterone (TESTOSTERONE CYPIONATE)",
      "summary": "INDICATIONS AND USAGE DEPO-Testosterone Injection is indicated for replacement therapy in the male in conditions associated with symptoms of deficiency or absence of endogenous testosterone. 1. Primary hypogonadism (congenital or acquired)-testicular failure due to",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cfbb53d4-b868-4a28-8436-f9112eb01c39",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 10379 testosterone"
    },
    {
      "item_id": "federal_register:2026-25288",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-14T00:00:00Z",
      "title": "Order Under Sections 362 and 365 of the Public Health Service Act Continuing the Suspension of the Right To Introduce Certain Persons From Countries Where a Quarantinable Communicable Disease Exists",
      "summary": "The Centers for Disease Control and Prevention (CDC), a component of the Department of Health and Human Services (HHS), announces it is issuing an Order under Sections 362 and 365 of the Public Health Service Act, and associated implementing regulations, continuing the",
      "source_url": "https://www.federalregister.gov/documents/2026/12/14/2026-25288/order-under-sections-362-and-365-of-the-public-health-service-act-continuing-the-suspension-of-the",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25309",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-14T00:00:00Z",
      "title": "Agency Information Collection Activities, Submission for Office of Management and Budget Review, Comment Request, Imports and Electronic Import Entries",
      "summary": "The Food and Drug Administration (FDA) is announcing that a proposed collection of information has been submitted to the Office of Management and Budget (OMB) for review and clearance under the Paperwork Reduction Act of 1995.",
      "source_url": "https://www.federalregister.gov/documents/2026/12/14/2026-25309/agency-information-collection-activities-submission-for-office-of-management-and-budget-review",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25330",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-14T00:00:00Z",
      "title": "Agency Information Collection Activities: Proposed Collection, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/14/2026-25330/agency-information-collection-activities-proposed-collection-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25331",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-14T00:00:00Z",
      "title": "Agency Information Collection Activities: Submission for OMB Review, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/14/2026-25331/agency-information-collection-activities-submission-for-omb-review-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25388",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-14T00:00:00Z",
      "title": "Agency Forms Undergoing Paperwork Reduction Act Review",
      "summary": "Federal Register document.",
      "source_url": "https://www.federalregister.gov/documents/2026/12/14/2026-25388/agency-forms-undergoing-paperwork-reduction-act-review",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25389",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-14T00:00:00Z",
      "title": "Proposed Data Collection Submitted for Public Comment and Recommendations",
      "summary": "The Centers for Disease Control and Prevention (CDC), as part of its continuing effort to reduce public burden and maximize the utility of government information, invites the general public and other federal agencies the opportunity to comment on a continuing information",
      "source_url": "https://www.federalregister.gov/documents/2026/12/14/2026-25389/proposed-data-collection-submitted-for-public-comment-and-recommendations",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:8abb0653-969b-41e8-90c0-c5da5dbaf64a",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-14T00:00:00Z",
      "title": "FINGOLIMOD",
      "summary": "1 INDICATIONS AND USAGE Fingolimod capsules are indicated for the treatment of relapsing forms of multiple sclerosis (MS), to include clinically isolated syndrome, relapsing-remitting disease, and active secondary progressive disease, in patients 10 years of age and older.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8abb0653-969b-41e8-90c0-c5da5dbaf64a",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Brain and nerves",
      "code_label": "ICD-10 G35 Multiple sclerosis"
    },
    {
      "item_id": "openfda_label:87e97409-cdd9-4b35-ab7a-d1c5f6f1d2e1",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-12T00:00:00Z",
      "title": "OXYGEN",
      "summary": "Label updated in the openFDA drug label index.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=87e97409-cdd9-4b35-ab7a-d1c5f6f1d2e1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:11e230ba-9fc6-417c-b5c3-8d08dbad10fd",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-11T00:00:00Z",
      "title": "DICLOFENAC SODIUM",
      "summary": "WARNING: RISK OF SERIOUS CARDIOVASCULAR AND GASTROINTESTINAL EVENTS Cardiovascular Thrombotic Events • Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction and stroke, which can be",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=11e230ba-9fc6-417c-b5c3-8d08dbad10fd",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Heart and vessels",
      "code_label": "ICD-10 I21.9 Acute myocardial infarction unspecified"
    },
    {
      "item_id": "openfda_label:1d722dc2-7909-454e-b989-095677079044",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-11T00:00:00Z",
      "title": "BUPROPION HYDROCHLORIDE",
      "summary": "WARNING: SUICIDAL THOUGHTS AND BEHAVIORS SUICIDALITY AND ANTIDEPRESSANT DRUGS Antidepressants increased the risk of suicidal thoughts and behavior in children, adolescents, and young adults in short-term trials. These trials did not show an increase in the risk of suicidal",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1d722dc2-7909-454e-b989-095677079044",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. R45.851 Suicidal ideations. RxNorm 42347 bupropion"
    },
    {
      "item_id": "openfda_label:2a13267f-c47f-4791-a8f9-4bbb5c804027",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-11T00:00:00Z",
      "title": "BUPROPION HYDROCHLORIDE",
      "summary": "WARNING: SUICIDAL THOUGHTS AND BEHAVIORS SUICIDALITY AND ANTIDEPRESSANT DRUGS Antidepressants increased the risk of suicidal thoughts and behavior in children, adolescents, and young adults in short-term trials. These trials did not show an increase in the risk of suicidal",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2a13267f-c47f-4791-a8f9-4bbb5c804027",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. R45.851 Suicidal ideations. RxNorm 42347 bupropion"
    },
    {
      "item_id": "openfda_label:3a620125-898a-47ba-9000-4295c3a3ad72",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-11T00:00:00Z",
      "title": "DILTIAZEM HYDROCHLORIDE",
      "summary": "INDICATIONS AND USAGE DILT-XR [Diltiazem Hydrochloride Extended-Release Capsules, USP (Once-a-day dosage)] are indicated for the treatment of hypertension. Diltiazem hydrochloride may be used alone or in combination with other antihypertensive medications, such as diuretics.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3a620125-898a-47ba-9000-4295c3a3ad72",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension. RxNorm 3443 diltiazem"
    },
    {
      "item_id": "openfda_label:4995328f-287c-4d4a-9b5f-9d354cc530fb",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-11T00:00:00Z",
      "title": "GLIPIZIDE",
      "summary": "INDICATIONS AND USAGE Glipizide tablets are indicated as an adjunct to diet and exercise to improve glycemic control in adults with type 2 diabetes mellitus.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4995328f-287c-4d4a-9b5f-9d354cc530fb",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Diabetes and metabolism",
      "code_label": "ICD-10 E11.9 Type 2 diabetes mellitus without complications. RxNorm 4821 glipizide"
    }
  ],
  "areas": [
    {
      "area": "Heart and vessels",
      "item_count": 18
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 5
    },
    {
      "area": "Mental health",
      "item_count": 5
    },
    {
      "area": "Cancer",
      "item_count": 3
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
      "area": "Infection",
      "item_count": 2
    },
    {
      "area": "Skin",
      "item_count": 2
    },
    {
      "area": "Bone and joint",
      "item_count": 1
    },
    {
      "area": "Not coded",
      "item_count": 217
    }
  ],
  "weekly": [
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
      "item_count": 2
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
      "item_count": 17
    },
    {
      "week_start": "2026-11-09",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 14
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
      "item_count": 15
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
      "item_count": 67
    },
    {
      "week_start": "2026-12-07",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 3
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
      "item_count": 1
    },
    {
      "week_start": "2026-12-14",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 5
    },
    {
      "week_start": "2026-12-14",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 0
    },
    {
      "week_start": "2026-12-14",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 18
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
      "item_count": 72
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "item_count": 66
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
  "generated_at": "2026-12-17T17:48:58Z"
};
