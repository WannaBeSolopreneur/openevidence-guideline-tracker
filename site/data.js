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
      "as_of": "2026-12-28",
      "days_elapsed": 1,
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
      "as_of": "2026-12-28",
      "days_elapsed": 1,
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
      "current_value": 0.43243243243243246,
      "target_value": 0.4,
      "current_label": "43.2%",
      "target_label": "40%",
      "progress_ratio": 1.0810810810810811,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 3,
      "as_of": "2026-12-28",
      "days_elapsed": 1,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    },
    {
      "goal_id": "high_impact_week",
      "label": "High-impact changes this week",
      "detail": "Example target. Boxed warnings, CDC recommendations, Class I recalls, and FDA guidance notices published this week. Pace line is day 1 of 7.",
      "unit": "count",
      "metric_kind": "pace",
      "direction": "higher",
      "current_value": 1.0,
      "target_value": 4.0,
      "current_label": "1",
      "target_label": "4",
      "progress_ratio": 0.25,
      "pace_ratio": 0.14285714285714285,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 4,
      "as_of": "2026-12-28",
      "days_elapsed": 1,
      "days_in_period": 7,
      "on_track_ratio": 0.95,
      "at_risk_ratio": 0.8
    }
  ],
  "sources": [
    {
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "fetched_at": "2026-12-28T22:11:11Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-17T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-28T22:11:11Z",
      "record_count": 71,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-24T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-28T22:11:11Z",
      "record_count": 68,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-12-16T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-28T22:11:11Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-28T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:6701af43-bf7d-45c4-a331-a18d16bd68f7",
      "item_id": "openfda_label:6701af43-bf7d-45c4-a331-a18d16bd68f7",
      "source_name": "FDA labels",
      "title": "Bupropion Hydrochloride SR (BUPROPION HYDROCHLORIDE)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6701af43-bf7d-45c4-a331-a18d16bd68f7",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-24T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:94b245a2-deb3-4459-82b6-d0b20c6a6e30",
      "item_id": "openfda_label:94b245a2-deb3-4459-82b6-d0b20c6a6e30",
      "source_name": "FDA labels",
      "title": "VORTIOXETINE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=94b245a2-deb3-4459-82b6-d0b20c6a6e30",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-24T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:bdc9354b-172e-4bb3-895a-6c7cfef0ef14",
      "item_id": "openfda_label:bdc9354b-172e-4bb3-895a-6c7cfef0ef14",
      "source_name": "FDA labels",
      "title": "QUETIAPINE FUMARATE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bdc9354b-172e-4bb3-895a-6c7cfef0ef14",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-24T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:fd569104-8243-48fa-8e93-5a08654ad6dd",
      "item_id": "openfda_label:fd569104-8243-48fa-8e93-5a08654ad6dd",
      "source_name": "FDA labels",
      "title": "CELECOXIB",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fd569104-8243-48fa-8e93-5a08654ad6dd",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-24T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:103c39e2-f3c8-40fc-a57e-3af018fb4af4",
      "item_id": "openfda_label:103c39e2-f3c8-40fc-a57e-3af018fb4af4",
      "source_name": "FDA labels",
      "title": "SACUBITRIL AND VALSARTAN",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=103c39e2-f3c8-40fc-a57e-3af018fb4af4",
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
    },
    {
      "item_id": "openfda_label:67da041b-7ad5-4309-86b3-8c30a5f9465e",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "ROSUVASTATIN CALCIUM",
      "summary": "1 INDICATIONS AND USAGE Rosuvastatin tablets is indicated: To reduce the risk of major adverse cardiovascular (CV) events (CV death, nonfatal myocardial infarction, nonfatal stroke, or an arterial revascularization procedure) in adults at increased risk for CV events. As an",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=67da041b-7ad5-4309-86b3-8c30a5f9465e",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I21.9 Acute myocardial infarction unspecified. RxNorm 301542 rosuvastatin"
    },
    {
      "item_id": "openfda_label:813e8ca2-de54-4a7c-a2d2-8bd44396c341",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "MILRINONE LACTATE",
      "summary": "INDICATIONS AND USAGE Milrinone lactate injection is indicated for the short-term intravenous treatment of patients with acute decompensated heart failure. Patients receiving milrinone should be observed closely with appropriate electrocardiographic equipment. The facility for",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=813e8ca2-de54-4a7c-a2d2-8bd44396c341",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I50.9 Heart failure unspecified. RxNorm 3407 digoxin"
    },
    {
      "item_id": "openfda_label:94b245a2-deb3-4459-82b6-d0b20c6a6e30",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "VORTIOXETINE",
      "summary": "WARNING: SUICIDAL THOUGHTS AND BEHAVIORS Antidepressants increased the risk of suicidal thoughts and behavior in pediatric and young adult patients in short-term studies. Closely monitor all antidepressant-treated patients for clinical worsening, and for emergence of suicidal",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=94b245a2-deb3-4459-82b6-d0b20c6a6e30",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. R45.851 Suicidal ideations"
    },
    {
      "item_id": "openfda_label:96fe84e2-b824-4abb-b53a-a57455c65d65",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "ARMODAFINIL",
      "summary": "1 INDICATIONS AND USAGE Armodafinil tablets are indicated to improve wakefulness in adult patients with excessive sleepiness associated with obstructive sleep apnea (OSA), narcolepsy, or shift work disorder (SWD). Limitations of Use In OSA, armodafinil tablets are indicated to",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=96fe84e2-b824-4abb-b53a-a57455c65d65",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:b8f5dd01-374e-46cd-bd59-8d92fd5c67e0",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "ARMODAFINIL",
      "summary": "1 INDICATIONS AND USAGE Armodafinil tablets are indicated to improve wakefulness in adult patients with excessive sleepiness associated with obstructive sleep apnea (OSA), narcolepsy, or shift work disorder (SWD). Limitations of Use In OSA, armodafinil tablets are indicated to",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b8f5dd01-374e-46cd-bd59-8d92fd5c67e0",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:bdc9354b-172e-4bb3-895a-6c7cfef0ef14",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "QUETIAPINE FUMARATE",
      "summary": "WARNING: INCREASED MORTALITY IN ELDERLY PATIENTS WITH DEMENTIA-RELATED PSYCHOSIS, AND SUICIDAL THOUGHTS AND BEHAVIORS WARNING: INCREASED MORTALITY IN ELDERLY PATIENTS WITH DEMENTIA-RELATED PSYCHOSIS, AND SUICIDAL THOUGHTS AND BEHAVIORS See full prescribing information for",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bdc9354b-172e-4bb3-895a-6c7cfef0ef14",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F31.9 Bipolar disorder unspecified. R45.851 Suicidal ideations. RxNorm 51272 quetiapine"
    },
    {
      "item_id": "openfda_label:df9c7c84-a8d9-4da8-babe-c55c9420d4e6",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "GABAPENTIN",
      "summary": "1 INDICATIONS AND USAGE Gabapentin is indicated for: Management of postherpetic neuralgia in adults Adjunctive therapy in the treatment of partial onset seizures, with and without secondary generalization, in adults and pediatric patients 3 years and older with epilepsy",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=df9c7c84-a8d9-4da8-babe-c55c9420d4e6",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Brain and nerves",
      "code_label": "ICD-10 G40.909 Epilepsy unspecified not intractable without status epilepticus. RxNorm 25480 gabapentin"
    },
    {
      "item_id": "openfda_label:f31172a2-0ae9-49f2-b797-b26fe33f3f64",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "GABAPENTIN",
      "summary": "1 INDICATIONS AND USAGE Gabapentin is indicated for: Management of postherpetic neuralgia in adults Adjunctive therapy in the treatment of partial onset seizures, with and without secondary generalization, in adults and pediatric patients 3 years and older with epilepsy",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f31172a2-0ae9-49f2-b797-b26fe33f3f64",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Brain and nerves",
      "code_label": "ICD-10 G40.909 Epilepsy unspecified not intractable without status epilepticus. RxNorm 25480 gabapentin"
    },
    {
      "item_id": "openfda_label:fd569104-8243-48fa-8e93-5a08654ad6dd",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-24T00:00:00Z",
      "title": "CELECOXIB",
      "summary": "WARNING: RISK OF SERIOUS CARDIOVASCULAR AND GASTROINTESTINAL EVENTS Cardiovascular Thrombotic Events Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious cardiovascular thrombotic events, including myocardial infarction, and stroke, which can be",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fd569104-8243-48fa-8e93-5a08654ad6dd",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Heart and vessels",
      "code_label": "ICD-10 I21.9 Acute myocardial infarction unspecified. M05.9 Rheumatoid arthritis with rheumatoid factor unspecified. RxNorm 140587 celecoxib"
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
      "item_id": "openfda_label:06c2fb2e-0539-4f16-bac4-e15a575ca802",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "CEPHALEXIN",
      "summary": "1 INDICATIONS AND USAGE Cephalexin is a cephalosporin antibacterial drug indicated for the treatment of the following infections caused by susceptible isolates of designated bacteria in adults and pediatric patients aged one year and older: • Respiratory tract infection ( 1.1 )",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=06c2fb2e-0539-4f16-bac4-e15a575ca802",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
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
      "item_id": "openfda_label:103c39e2-f3c8-40fc-a57e-3af018fb4af4",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "SACUBITRIL AND VALSARTAN",
      "summary": "WARNING: FETAL TOXICITY • When pregnancy is detected, discontinue Sacubitril and valsartan tablets as soon as possible. (5.1) • Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus. (5.1) WARNING: FETAL TOXICITY See full",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=103c39e2-f3c8-40fc-a57e-3af018fb4af4",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Heart and vessels",
      "code_label": "ICD-10 I50.9 Heart failure unspecified. RxNorm 1656328 sacubitril. RxNorm 69749 valsartan"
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
      "item_id": "openfda_label:16c12a56-4550-414b-ac9d-b785b41fea6b",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "CIBINQO (ABROCITINIB)",
      "summary": "WARNING: SERIOUS INFECTIONS, MORTALITY, MALIGNANCY, MAJOR ADVERSE CARDIOVASCULAR EVENTS, and THROMBOSIS WARNING: SERIOUS INFECTIONS, MORTALITY, MALIGNANCY, MAJOR ADVERSE CARDIOVASCULAR EVENTS (MACE), and THROMBOSIS See full prescribing information for complete boxed warning. •",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=16c12a56-4550-414b-ac9d-b785b41fea6b",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:1917a2a1-1591-4383-8466-ae12988b209f",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Clobetasol Propionate Cream 0.05% Clobetasol Propionate Cream 0.05% (CLOBETASOL PROPIONATE CREAM 0.05%)",
      "summary": "INDICATIONS AND USAGE: Clobetasol propionate cream USP, 0.05% is super-high potency corticosteroid formulation indicated for the relief of the inflammatory and pruritic manifestations of corticosteroid-responsive dermatoses. Treatment beyond 2 consecutive weeks is not",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1917a2a1-1591-4383-8466-ae12988b209f",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:21be6b3b-add3-43e7-af93-30350aefc89e",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-23T00:00:00Z",
      "title": "Bupropion Hydrochloride SR (BUPROPION HYDROCHLORIDE)",
      "summary": "WARNING: SUICIDAL THOUGHTS AND BEHAVIORS SUICIDALITY AND ANTIDEPRESSANT DRUGS Antidepressants increased the risk of suicidal thoughts and behavior in children, adolescents, and young adults in short-term trials. These trials did not show an increase in the risk of suicidal",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=21be6b3b-add3-43e7-af93-30350aefc89e",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. R45.851 Suicidal ideations. RxNorm 42347 bupropion"
    }
  ],
  "areas": [
    {
      "area": "Heart and vessels",
      "item_count": 16
    },
    {
      "area": "Mental health",
      "item_count": 11
    },
    {
      "area": "Infection",
      "item_count": 6
    },
    {
      "area": "Brain and nerves",
      "item_count": 5
    },
    {
      "area": "Cancer",
      "item_count": 5
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 5
    },
    {
      "area": "Bone and joint",
      "item_count": 2
    },
    {
      "area": "Lung",
      "item_count": 1
    },
    {
      "area": "Skin",
      "item_count": 1
    },
    {
      "area": "Not coded",
      "item_count": 207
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
      "item_count": 71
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
      "item_count": 0
    },
    {
      "week_start": "2026-12-28",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "item_count": 0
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
      "item_count": 7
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
      "item_count": 71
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
  "generated_at": "2026-12-28T22:11:11Z"
};
