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
      "as_of": "2026-12-15",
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
      "current_value": 153.0,
      "target_value": 48.0,
      "current_label": "153 hours",
      "target_label": "48 hours",
      "progress_ratio": 0.3137254901960784,
      "pace_ratio": null,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 2,
      "as_of": "2026-12-15",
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
      "current_value": 0.3654618473895582,
      "target_value": 0.4,
      "current_label": "36.5%",
      "target_label": "40%",
      "progress_ratio": 0.9136546184738955,
      "pace_ratio": null,
      "status": "at_risk",
      "status_label": "At risk",
      "sort_order": 3,
      "as_of": "2026-12-15",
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
      "current_value": 1.0,
      "target_value": 4.0,
      "current_label": "1",
      "target_label": "4",
      "progress_ratio": 0.25,
      "pace_ratio": 0.2857142857142857,
      "status": "at_risk",
      "status_label": "At risk",
      "sort_order": 4,
      "as_of": "2026-12-15",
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
      "fetched_at": "2026-12-15T09:49:53Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-10T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-15T09:49:53Z",
      "record_count": 63,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-15T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-15T09:49:53Z",
      "record_count": 66,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-12-09T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-15T09:49:53Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-15T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:ae8c18c9-3e7d-4515-b980-120025a88fc1",
      "item_id": "openfda_label:ae8c18c9-3e7d-4515-b980-120025a88fc1",
      "source_name": "FDA labels",
      "title": "ISOVUE 200 (IOPAMIDOL)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ae8c18c9-3e7d-4515-b980-120025a88fc1",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-15T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:ae71c003-883a-4cd8-ad50-e8cc9a54e971",
      "item_id": "openfda_label:ae71c003-883a-4cd8-ad50-e8cc9a54e971",
      "source_name": "FDA labels",
      "title": "HERZUMA (TRASTUZUMAB)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ae71c003-883a-4cd8-ad50-e8cc9a54e971",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-10T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:1583e691-5823-4a68-aafc-bf80b8854233",
      "item_id": "openfda_label:1583e691-5823-4a68-aafc-bf80b8854233",
      "source_name": "FDA labels",
      "title": "Orthaphen (DICLOFENAC SODIUM AND MENTHOL, METHYL SALICYLATE)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1583e691-5823-4a68-aafc-bf80b8854233",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-09T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:2cb52683-1e74-4831-a771-55a78536cfe5",
      "item_id": "openfda_label:2cb52683-1e74-4831-a771-55a78536cfe5",
      "source_name": "FDA labels",
      "title": "ARSENIC TRIOXIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2cb52683-1e74-4831-a771-55a78536cfe5",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-09T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:4a1d5ca0-4098-4588-a45e-cddc81fcd840",
      "item_id": "openfda_label:4a1d5ca0-4098-4588-a45e-cddc81fcd840",
      "source_name": "FDA labels",
      "title": "Escitalopram (ESCITALOPRAM OXALATE)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4a1d5ca0-4098-4588-a45e-cddc81fcd840",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-09T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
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
      "item_id": "federal_register:2026-25289",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-14T00:00:00Z",
      "title": "Agency Information Collection Activities: Proposed Collection, Comment Request",
      "summary": "Federal Register document.",
      "source_url": "https://www.federalregister.gov/documents/2026/12/14/2026-25289/agency-information-collection-activities-proposed-collection-comment-request",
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
      "item_id": "federal_register:2026-25172",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-11T00:00:00Z",
      "title": "Reducing Federal Burden for Head Start Programs",
      "summary": "In this final rule, the Administration for Children and Families (ACF) rescinds and replaces the Head Start Program Performance Standards (Performance Standards), last revised in 2024. This final rule significantly reduces Federal bureaucratic burden on Head Start programs,",
      "source_url": "https://www.federalregister.gov/documents/2026/12/11/2026-25172/reducing-federal-burden-for-head-start-programs",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25211",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-11T00:00:00Z",
      "title": "Ensuring Program Integrity for Head Start Programs",
      "summary": "This NPRM proposes to add citizenship and immigration status verification requirements for program recipients to the Head Start Program Performance Standards (Performance Standards), last revised in 2026. The proposed Performance Standards ensure that only U.S. citizens, U.S.",
      "source_url": "https://www.federalregister.gov/documents/2026/12/11/2026-25211/ensuring-program-integrity-for-head-start-programs",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:767034",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-10T00:00:00Z",
      "title": "Postexposure Prophylaxis for Bacillus anthracis Exposure Associated with Cow Necropsy - Utah, February 2026",
      "summary": "This report describes the response following exposure to <em>B. anthracis</em> at a veterinary laboratory in Utah.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7548a1.htm?s_cid=OS_mm7548a1_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:767035",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-10T00:00:00Z",
      "title": "Prevalence of Diabetic Retinopathy Assessments Among Adults with Diabetes - United States, 2022 - 2024",
      "summary": "This report describes the prevalence of diabetic retinopathy assessments among adults with diabetes.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7548a2.htm?s_cid=OS_mm7548a2_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:767036",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-10T00:00:00Z",
      "title": "Severe Pertussis - United States, 2016 - 2024",
      "summary": "This report describes the percentage of patients with pertussis who were hospitalized.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7548a3.htm?s_cid=OS_mm7548a3_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:767037",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-12-10T00:00:00Z",
      "title": "QuickStats: Percentage of Residential Care Communities That Use Electronic Health Records, by Number of Beds - United States, 2018, 2020, 2022, and 2025",
      "summary": "This report describes the percentage of residential care communities that use electronic health records.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7548a4.htm?s_cid=OS_mm7548a4_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25055",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-10T00:00:00Z",
      "title": "Work Participation Rate Calculation Changes: Recalibration of the Caseload Reduction Credit and Prohibition of Small Checks in Work Participation Rate Calculation",
      "summary": "This Final Rule amends the Temporary Assistance for Needy Families (TANF) program regulations to reset the base year of the caseload reduction credit to the new year established by Congress of FY 2015, and to exclude from the TANF work participation rate calculations certain",
      "source_url": "https://www.federalregister.gov/documents/2026/12/10/2026-25055/work-participation-rate-calculation-changes-recalibration-of-the-caseload-reduction-credit-and",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-25059",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-10T00:00:00Z",
      "title": "Solicitation of Nominations for Appointment to the Advisory Committee to the Director",
      "summary": "In accordance with the Federal Advisory Committee Act, the Centers for Disease Control and Prevention (CDC), within the Department of Health and Human Services (HHS), is seeking nominations for membership on the Advisory Committee to the Director (ACD). ACD consists of up to 15",
      "source_url": "https://www.federalregister.gov/documents/2026/12/10/2026-25059/solicitation-of-nominations-for-appointment-to-the-advisory-committee-to-the-director",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:6a20824a-ee8a-4916-a045-158473e9ea23",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-10T00:00:00Z",
      "title": "HYDRALAZINE HYDROCHLORIDE",
      "summary": "INDICATIONS & USAGE Essential hypertension, alone or as an adjunct.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6a20824a-ee8a-4916-a045-158473e9ea23",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension. RxNorm 5470 hydralazine"
    },
    {
      "item_id": "openfda_label:70769fe5-5505-4de7-837b-02eb6de09a5a",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-10T00:00:00Z",
      "title": "FIDAXOMICIN",
      "summary": "1 INDICATIONS AND USAGE Fidaxomicin tablets are a macrolide antibacterial indicated in adult patients for the treatment of C. difficile -associated diarrhea. ( 1.1 ) To reduce the development of drug-resistant bacteria and maintain the effectiveness of fidaxomicin and other",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=70769fe5-5505-4de7-837b-02eb6de09a5a",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:a6bb54e2-0e75-4345-a606-7ac11e7b0275",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-10T00:00:00Z",
      "title": "HYDRALAZINE HYDROCHLORIDE",
      "summary": "INDICATIONS & USAGE Essential hypertension, alone or as an adjunct.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a6bb54e2-0e75-4345-a606-7ac11e7b0275",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension. RxNorm 5470 hydralazine"
    },
    {
      "item_id": "openfda_label:ae71c003-883a-4cd8-ad50-e8cc9a54e971",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-10T00:00:00Z",
      "title": "HERZUMA (TRASTUZUMAB)",
      "summary": "WARNING: CARDIOMYOPATHY, INFUSION REACTIONS, EMBRYO-FETAL TOXICITY, and PULMONARY TOXICITY WARNING: CARDIOMYOPATHY, INFUSION REACTIONS, EMBRYO-FETAL TOXICITY, and PULMONARY TOXICITY See full prescribing information for complete boxed warning Cardiomyopathy: Trastuzumab products",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ae71c003-883a-4cd8-ad50-e8cc9a54e971",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Cancer",
      "code_label": "ICD-10 C50.919 Malignant neoplasm of unspecified site of unspecified female breast. RxNorm 224905 trastuzumab"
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
    }
  ],
  "areas": [
    {
      "area": "Heart and vessels",
      "item_count": 14
    },
    {
      "area": "Mental health",
      "item_count": 7
    },
    {
      "area": "Cancer",
      "item_count": 6
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 3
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
      "area": "Skin",
      "item_count": 1
    },
    {
      "area": "Not coded",
      "item_count": 214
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
      "item_count": 3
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
      "item_count": 18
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
      "item_count": 61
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
      "item_count": 17
    },
    {
      "week_start": "2026-12-14",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "item_count": 0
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
      "item_count": 0
    },
    {
      "week_start": "2026-12-14",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "item_count": 11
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
  "generated_at": "2026-12-15T09:49:53Z"
};
