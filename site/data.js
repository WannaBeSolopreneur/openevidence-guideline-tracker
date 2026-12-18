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
      "as_of": "2026-12-18",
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
      "current_value": 89.0,
      "target_value": 48.0,
      "current_label": "89 hours",
      "target_label": "48 hours",
      "progress_ratio": 0.5393258426966292,
      "pace_ratio": null,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 2,
      "as_of": "2026-12-18",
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
      "current_value": 0.396,
      "target_value": 0.4,
      "current_label": "39.6%",
      "target_label": "40%",
      "progress_ratio": 0.99,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 3,
      "as_of": "2026-12-18",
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
      "current_value": 29.0,
      "target_value": 4.0,
      "current_label": "29",
      "target_label": "4",
      "progress_ratio": 7.25,
      "pace_ratio": 0.7142857142857143,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 4,
      "as_of": "2026-12-18",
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
      "fetched_at": "2026-12-18T17:31:41Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-17T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-18T17:31:41Z",
      "record_count": 64,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-16T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-18T17:31:41Z",
      "record_count": 66,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-12-09T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-18T17:31:41Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-18T00:00:00Z"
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
      "action_id": "openfda_label:028c0d6e-fb4c-4121-a8fb-340a2ef96371",
      "item_id": "openfda_label:028c0d6e-fb4c-4121-a8fb-340a2ef96371",
      "source_name": "FDA labels",
      "title": "THYQUIDITY (LEVOTHYROXINE SODIUM)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=028c0d6e-fb4c-4121-a8fb-340a2ef96371",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-15T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:2d964c13-88ad-43be-88d4-a3a7ea4d5b5e",
      "item_id": "openfda_label:2d964c13-88ad-43be-88d4-a3a7ea4d5b5e",
      "source_name": "FDA labels",
      "title": "Visipaque (IODIXANOL)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2d964c13-88ad-43be-88d4-a3a7ea4d5b5e",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-15T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:4239fc32-e5cb-4393-b90c-742db42b5d07",
      "item_id": "openfda_label:4239fc32-e5cb-4393-b90c-742db42b5d07",
      "source_name": "FDA labels",
      "title": "FLUVOXAMINE MALEATE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4239fc32-e5cb-4393-b90c-742db42b5d07",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-15T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:46eef194-760d-43ea-86c5-341927277c91",
      "item_id": "openfda_label:46eef194-760d-43ea-86c5-341927277c91",
      "source_name": "FDA labels",
      "title": "CARBAMAZEPINE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=46eef194-760d-43ea-86c5-341927277c91",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-15T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
    {
      "item_id": "federal_register:2026-25840",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-18T00:00:00Z",
      "title": "Agency Information Collection Activities: Proposed Collection, Comment Request",
      "summary": "The Centers for Medicare & Medicaid Services (CMS) is announcing an opportunity for the public to comment on CMS' intention to collect information from the public. Under the Paperwork Reduction Act of 1995 (PRA), federal agencies are required to publish notice in the Federal",
      "source_url": "https://www.federalregister.gov/documents/2026/12/18/2026-25840/agency-information-collection-activities-proposed-collection-comment-request",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25841",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-18T00:00:00Z",
      "title": "340B Drug Pricing Program: Interpretation of Section 340B(a)(4)(K) of the Public Health Service Act Regarding Certain Sexually Transmitted Disease and Tuberculosis Clinics, Request for Comments",
      "summary": "HRSA is issuing this interpretive rule to advise the public of HRSA's construction of section 340B(a)(4)(K) of the Public Health Service Act (PHS Act), which applies to Sexually Transmitted Disease (STD) and Tuberculosis (TB) clinics. The operative statutory language was enacted",
      "source_url": "https://www.federalregister.gov/documents/2026/12/18/2026-25841/340b-drug-pricing-program-interpretation-of-section-340ba4k-of-the-public-health-service-act",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Infection",
      "code_label": "ICD-10 A15.9 Respiratory tuberculosis unspecified"
    },
    {
      "item_id": "cdc_mmwr:767134",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-17T00:00:00Z",
      "title": "Hepatitis C Outbreak Associated with Injectable Drug Diversion by an Infected Health Care Provider - New York City, 2024",
      "summary": "This report describes cases of hepatitis C virus outbreak among patients at an office-based surgery center in New York City.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7549a1.htm?s_cid=OS_mm7549a1_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Infection",
      "code_label": "ICD-10 B18.2 Chronic viral hepatitis C"
    },
    {
      "item_id": "cdc_mmwr:767135",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-17T00:00:00Z",
      "title": "Coccidioidomycosis (Valley Fever) Outbreak Among Construction Workers at a Solar Farm Construction Site - California, August 2024 - April 2025",
      "summary": "This report describes seven confirmed and six probable coccidioidomycosis cases among construction workers at a California solar farm.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7549a2.htm?s_cid=OS_mm7549a2_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:767136",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-17T00:00:00Z",
      "title": "Erratum: Vol. 75, No. SS-2",
      "summary": "This report describes an erratum for Vol. 75, No. SS-2.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7549a3.htm?s_cid=OS_mm7549a3_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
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
      "item_id": "openfda_label:028c0d6e-fb4c-4121-a8fb-340a2ef96371",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "THYQUIDITY (LEVOTHYROXINE SODIUM)",
      "summary": "WARNING: NOT FOR TREATMENT OF OBESITY OR FOR WEIGHT LOSS Thyroid hormones, including THYQUIDITY, either alone or with other therapeutic agents, should not be used for the treatment of obesity or for weight loss. In euthyroid patients, doses within the range of daily hormonal",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=028c0d6e-fb4c-4121-a8fb-340a2ef96371",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Diabetes and metabolism",
      "code_label": "ICD-10 E03.9 Hypothyroidism unspecified. E66.9 Obesity unspecified. RxNorm 10582 levothyroxine"
    },
    {
      "item_id": "openfda_label:10f2ae5b-a6fb-4804-9111-0cd067c2b1b2",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "PULMICORT FLEXHALER (BUDESONIDE)",
      "summary": "1 INDICATIONS AND USAGE PULMICORT FLEXHALER is a corticosteroid indicated for: • Maintenance treatment of asthma as prophylactic therapy in adult and pediatric patients six years of age or older ( 1 ) Limitations of Use: Not indicated for the relief of acute bronchospasm ( 1 )",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=10f2ae5b-a6fb-4804-9111-0cd067c2b1b2",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Lung",
      "code_label": "ICD-10 J45.909 Unspecified asthma uncomplicated. RxNorm 19831 budesonide"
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
      "item_id": "openfda_label:1d145e2f-8e7e-2e90-e063-6294a90a4449",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "EKTERLY (SEBETRALSTAT)",
      "summary": "1 INDICATIONS AND USAGE EKTERLY® is indicated for the treatment of acute attacks of hereditary angioedema (HAE) in adult and pediatric patients aged 12 years and older. EKTERLY ® is a plasma kallikrein inhibitor indicated for the treatment of acute attacks of hereditary",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1d145e2f-8e7e-2e90-e063-6294a90a4449",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:2d964c13-88ad-43be-88d4-a3a7ea4d5b5e",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "Visipaque (IODIXANOL)",
      "summary": "WARNING: NOT FOR INTRATHECAL USE Inadvertent intrathecal administration may cause death, convulsions/seizures, cerebral hemorrhage, coma, paralysis, arachnoiditis, acute renal failure, cardiac arrest, rhabdomyolysis, hyperthermia, and brain edema [see Contraindications (4) and",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2d964c13-88ad-43be-88d4-a3a7ea4d5b5e",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:2ee1eef5-8ec7-46c1-b4fa-13184915448f",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "DUTASTERIDE",
      "summary": "1 INDICATIONS AND USAGE Dutasteride capsules is a 5 alpha-reductase inhibitor indicated for the treatment of symptomatic benign prostatic hyperplasia (BPH) in men with an enlarged prostate to: ( 1.1 ) • improve symptoms, • reduce the risk of acute urinary retention, and • reduce",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2ee1eef5-8ec7-46c1-b4fa-13184915448f",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Cancer",
      "code_label": "ICD-10 C61 Malignant neoplasm of prostate. RxNorm 228790 dutasteride"
    },
    {
      "item_id": "openfda_label:4239fc32-e5cb-4393-b90c-742db42b5d07",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "FLUVOXAMINE MALEATE",
      "summary": "WARNING: SUICIDALITY AND ANTIDEPRESSANT DRUGS Antidepressants increased the risk compared to placebo of suicidal thinking and behavior (suicidality) in children, adolescents, and young adults in short-term studies of major depressive disorder (MDD) and other psychiatric",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4239fc32-e5cb-4393-b90c-742db42b5d07",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. R45.851 Suicidal ideations"
    },
    {
      "item_id": "openfda_label:46eef194-760d-43ea-86c5-341927277c91",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "CARBAMAZEPINE",
      "summary": "WARNING SERIOUS DERMATOLOGIC REACTIONS AND HLA-B*1502 ALLELE SERIOUS AND SOMETIMES FATAL DERMATOLOGIC REACTIONS, INCLUDING TOXIC EPIDERMAL NECROLYSIS (TEN) AND STEVENS-JOHNSON SYNDROME (SJS), HAVE BEEN REPORTED DURING TREATMENT WITH CARBAMAZEPINE. THESE REACTIONS ARE ESTIMATED",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=46eef194-760d-43ea-86c5-341927277c91",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Brain and nerves",
      "code_label": "ICD-10 G40.909 Epilepsy unspecified not intractable without status epilepticus. RxNorm 2002 carbamazepine"
    },
    {
      "item_id": "openfda_label:47daea9e-545d-4a67-b2b2-d12c3c98734b",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "FLUVOXAMINE MALEATE",
      "summary": "WARNING: SUICIDALITY AND ANTIDEPRESSANT DRUGS Antidepressants increased the risk compared to placebo of suicidal thinking and behavior (suicidality) in children, adolescents, and young adults in short-term studies of major depressive disorder (MDD) and other psychiatric",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=47daea9e-545d-4a67-b2b2-d12c3c98734b",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. R45.851 Suicidal ideations"
    },
    {
      "item_id": "openfda_label:516cc4f8-3583-4405-ab66-29d4fcc56d05",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "GLYCOPYRROLATE",
      "summary": "1 INDICATIONS AND USAGE Glycopyrrolate Injection is an anticholinergic indicated: in anesthesia (adult and pediatric patients) for reduction of salivary, tracheobronchial, and pharyngeal secretions, reduction of volume and acidity of gastric secretions, and blockade of cardiac",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=516cc4f8-3583-4405-ab66-29d4fcc56d05",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:54549d19-6311-4dbb-8622-fd3e5440551a",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-15T00:00:00Z",
      "title": "DOXAZOSIN",
      "summary": "1 INDICATIONS AND USAGE Doxazosin tablets are an alpha 1 adrenergic antagonist indicated for: Signs and symptoms of Benign Prostatic Hyperplasia (BPH) Treatment of HypertensionTreatment of Hypertension 1.1 Benign Prostatic Hyperplasia (BPH) Doxazosin tablets are indicated for",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=54549d19-6311-4dbb-8622-fd3e5440551a",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension"
    }
  ],
  "areas": [
    {
      "area": "Mental health",
      "item_count": 8
    },
    {
      "area": "Heart and vessels",
      "item_count": 7
    },
    {
      "area": "Brain and nerves",
      "item_count": 5
    },
    {
      "area": "Cancer",
      "item_count": 4
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 4
    },
    {
      "area": "Infection",
      "item_count": 4
    },
    {
      "area": "Lung",
      "item_count": 3
    },
    {
      "area": "Bone and joint",
      "item_count": 2
    },
    {
      "area": "Not coded",
      "item_count": 213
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
      "item_count": 17
    },
    {
      "week_start": "2026-11-09",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 12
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
      "item_count": 3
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
      "item_count": 4
    },
    {
      "week_start": "2026-12-14",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 61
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
      "item_count": 20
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
      "item_count": 64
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
  "generated_at": "2026-12-18T17:31:41Z"
};
