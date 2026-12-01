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
      "as_of": "2026-12-01",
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
      "current_value": 145.0,
      "target_value": 48.0,
      "current_label": "145 hours",
      "target_label": "48 hours",
      "progress_ratio": 0.3310344827586207,
      "pace_ratio": null,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 2,
      "as_of": "2026-12-01",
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
      "current_value": 0.3656716417910448,
      "target_value": 0.4,
      "current_label": "36.6%",
      "target_label": "40%",
      "progress_ratio": 0.9141791044776119,
      "pace_ratio": null,
      "status": "at_risk",
      "status_label": "At risk",
      "sort_order": 3,
      "as_of": "2026-12-01",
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
      "current_value": 0.0,
      "target_value": 4.0,
      "current_label": "0",
      "target_label": "4",
      "progress_ratio": 0.0,
      "pace_ratio": 0.2857142857142857,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 4,
      "as_of": "2026-12-01",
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
      "fetched_at": "2026-12-01T01:32:11Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-11-25T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-01T01:32:11Z",
      "record_count": 80,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-01T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-01T01:32:11Z",
      "record_count": 68,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-11-25T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-01T01:32:11Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-11-30T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:bf8a952c-f05b-4814-b55a-ed04be015269",
      "item_id": "openfda_label:bf8a952c-f05b-4814-b55a-ed04be015269",
      "source_name": "FDA labels",
      "title": "LEVOTHYROXINE SODIUM",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bf8a952c-f05b-4814-b55a-ed04be015269",
      "impact_reason": "Boxed warning",
      "published_at": "2026-11-26T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:07593aa4-f2c4-4d6e-b186-ab2a4ecaa38a",
      "item_id": "openfda_label:07593aa4-f2c4-4d6e-b186-ab2a4ecaa38a",
      "source_name": "FDA labels",
      "title": "MORPHINE SULFATE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07593aa4-f2c4-4d6e-b186-ab2a4ecaa38a",
      "impact_reason": "Boxed warning",
      "published_at": "2026-11-24T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:326e8ab0-6886-4749-9544-885b37070051",
      "item_id": "openfda_label:326e8ab0-6886-4749-9544-885b37070051",
      "source_name": "FDA labels",
      "title": "Paroxetine (PAROXETINE HYDROCHLORIDE)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=326e8ab0-6886-4749-9544-885b37070051",
      "impact_reason": "Boxed warning",
      "published_at": "2026-11-24T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:337bf03c-c1be-4246-b4b2-eca9fc0fee34",
      "item_id": "openfda_label:337bf03c-c1be-4246-b4b2-eca9fc0fee34",
      "source_name": "FDA labels",
      "title": "SITAGLIPTIN AND METFORMIN HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=337bf03c-c1be-4246-b4b2-eca9fc0fee34",
      "impact_reason": "Boxed warning",
      "published_at": "2026-11-24T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:41f88ae7-c124-5b9c-e054-00144ff88e88",
      "item_id": "openfda_label:41f88ae7-c124-5b9c-e054-00144ff88e88",
      "source_name": "FDA labels",
      "title": "ERGOTAMINE TARTRATE AND CAFFEINE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=41f88ae7-c124-5b9c-e054-00144ff88e88",
      "impact_reason": "Boxed warning",
      "published_at": "2026-11-24T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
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
      "item_id": "openfda_label:bf8a952c-f05b-4814-b55a-ed04be015269",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-26T00:00:00Z",
      "title": "LEVOTHYROXINE SODIUM",
      "summary": "WARNING: NOT FOR TREATMENT OF OBESITY OR FOR WEIGHT LOSS Larger doses may produce serious or even life-threatening manifestations of toxicity . ( 6 ) WARNING: NOT FOR TREATMENT OF OBESITY OR FOR WEIGHT LOSS See full prescribing information for complete boxed warning. Larger",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bf8a952c-f05b-4814-b55a-ed04be015269",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Diabetes and metabolism",
      "code_label": "ICD-10 E66.9 Obesity unspecified. RxNorm 10582 levothyroxine"
    },
    {
      "item_id": "cdc_mmwr:766910",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Differences Between Urban and Rural Counties in Pregnancy-Related Deaths - United States, 2015 - 2024",
      "summary": "This report describes differences between pregnancy-related deaths in urban and rural areas during 2015 - 2024.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7546a1.htm?s_cid=OS_mm7546a1_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:766911",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Notes from the Field: Death Involving the Semisynthetic Kratom-Derived Opioid Dihydro-7-Hydroxymitragynine (MGM-15) from a Product Labeled Cat's Claw - San Francisco, California, September 2026",
      "summary": "This report describes an accidental death in San Francisco, California, involving MGM-15.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7546a2.htm?s_cid=OS_mm7546a2_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "cdc_mmwr:766912",
      "source_id": "cdc_mmwr",
      "source_name": "CDC MMWR",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "QuickStats: Age-Adjusted Percentage of Adults Aged ≥18 Years Who Visited a Doctor or Other Health Professional During the Preceding 12 Months, by Urbanization Level and Family Income - United States, 2025",
      "summary": "This report describes the percentage of adults who visited a doctor or other health professional during the preceding 12 months.",
      "source_url": "https://www.cdc.gov/mmwr/volumes/75/wr/mm7546a3.htm?s_cid=OS_mm7546a3_x",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-23960",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Medicare Program, Contract Year 2028 Policy and Technical Changes to the Medicare Advantage Program, Medicare Prescription Drug Benefit Program, and Programs of All-Inclusive Care for the Elderly",
      "summary": "This proposed rule would revise the Medicare Advantage (Part C), Medicare Prescription Drug Benefit (Part D), and Programs of All- Inclusive Care for the Elderly regulations to implement changes related to marketing and communications, drug coverage, enrollment processes,",
      "source_url": "https://www.federalregister.gov/documents/2026/11/25/2026-23960/medicare-program-contract-year-2028-policy-and-technical-changes-to-the-medicare-advantage-program",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-23995",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Compounding Animal Drugs From Bulk Drug Substances: Compounding Under CGMP in Federally-Registered Facilities, Draft Guidance for Industry, Extension of Comment Period",
      "summary": "The Food and Drug Administration (FDA or the Agency) is extending the comment period for the notice of availability that appeared in the Federal Register of August 28, 2026. In the notice, FDA requested comments on the draft guidance for industry (GFI) #256B titled \"Compounding",
      "source_url": "https://www.federalregister.gov/documents/2026/11/25/2026-23995/compounding-animal-drugs-from-bulk-drug-substances-compounding-under-cgmp-in-federally-registered",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "federal_register:2026-24015",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Over-the-Counter Monograph Order Requests: Format and Content, Guidance for Industry, Availability",
      "summary": "The Food and Drug Administration (FDA or Agency) is announcing the availability of a final guidance for industry titled \"Over-the- Counter Monograph Order Requests: Format and Content.\" This guidance provides recommendations on the format and content of the information that a",
      "source_url": "https://www.federalregister.gov/documents/2026/11/25/2026-24015/over-the-counter-monograph-order-requests-format-and-content-guidance-for-industry-availability",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_enforcement:D-0183-2027",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Amiodarone Hydrochloride Tablets, USP, 200 mg, 60 Tablets per bottle, Rx Only, Manufactured by: UNICHEM LABORATORIES LTD., Ind. Area, Meerut Road, Ghaziabad -201 003, India.",
      "summary": "Presence of Foreign Substance",
      "source_url": "https://api.fda.gov/drug/enforcement.json?search=recall_number:\"D-0183-2027\"&limit=1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 833528 amiodarone hydrochloride. RxNorm 703 amiodarone"
    },
    {
      "item_id": "openfda_enforcement:D-0184-2027",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "shield labs BODY ACNE WASH (benzoyl peroxide10%), 8.5 fl oz / 250 mL bottles, Distributed by Shield Skin LLC, Miami, FL 333130 UPC 1 991284 72073 2",
      "summary": "CGMP Deviations",
      "source_url": "https://api.fda.gov/drug/enforcement.json?search=recall_number:\"D-0184-2027\"&limit=1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_enforcement:D-0186-2027",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Sumatriptan and Naproxen Sodium Tablets, 85mg/500mg,9-count bottle, Rx only, SUN PHARMA, NDC 47335-410-22.",
      "summary": "Failed Dissolution Specifications: (OOS) results was observed for dissolution Test during the analysis performed at the 12month Stability",
      "source_url": "https://api.fda.gov/drug/enforcement.json?search=recall_number:\"D-0186-2027\"&limit=1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 849450 sumatriptan and naproxen sodium. RxNorm 7258 naproxen. RxNorm 37418 sumatriptan"
    },
    {
      "item_id": "openfda_enforcement:D-0187-2027",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Sumatriptan and Naproxen Sodium Tablets, 85mg/500mg, 9-count bottle, Rx only, Northstar Healthcase Holdings Ltd., NDC 16714-891-01.",
      "summary": "Failed Dissolution Specifications: (OOS) results was observed for dissolution Test during the analysis performed at the 12month Stability",
      "source_url": "https://api.fda.gov/drug/enforcement.json?search=recall_number:\"D-0187-2027\"&limit=1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 849450 sumatriptan and naproxen sodium. RxNorm 7258 naproxen. RxNorm 37418 sumatriptan"
    },
    {
      "item_id": "openfda_enforcement:D-0188-2027",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "foamgle Mouthwash, Super Mint (Allantoin 0.05%), 50 ml/1.69 fl. oz per bottle, Manufacturer & Distributor: KM PHARMACEUTICAL Co., Ltd., 121 Pyeongtaekhang-ro, 268 beon-gil,",
      "summary": "cGMP Deviations.",
      "source_url": "https://api.fda.gov/drug/enforcement.json?search=recall_number:\"D-0188-2027\"&limit=1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_enforcement:D-0190-2027",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Cyanocobalamin Injection, USP, 1,000 mcg/mL, 1 mL in a 2mL Multiple-Dose Vial, Rx only, American Regent, Inc., Shirley, NY 11967, Pack NDC: 0517-0031-25, Vial NDC 0517-0031-01.",
      "summary": "Presence of Particulate Matter: presence of cellulose fiber",
      "source_url": "https://api.fda.gov/drug/enforcement.json?search=recall_number:\"D-0190-2027\"&limit=1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 309594 cyanocobalamin. RxNorm 11248 cyanocobalamin"
    },
    {
      "item_id": "openfda_enforcement:D-0191-2027",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Sterile Water for Injection, USP, 2000 mL, 2L Bag, B. Braun Medical Inc., Bethlehem, PA 18018 USA, NDC 0264-7385-50.",
      "summary": "Lack of Assurance of Sterility",
      "source_url": "https://api.fda.gov/drug/enforcement.json?search=recall_number:\"D-0191-2027\"&limit=1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_enforcement:D-0193-2027",
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Dasatinib Tablets, 100 mg, 30 Tablets per bottle, Rx only, Manufactured For: Teva Pharmaceuticals, Parsippany, NJ 07054. NDC: 0480-5104-56",
      "summary": "Product Mix-up: 50mg Dasatinib tablets found in two bottles of Dasatinib 100mg tablets.",
      "source_url": "https://api.fda.gov/drug/enforcement.json?search=recall_number:\"D-0193-2027\"&limit=1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 643109 dasatinib. RxNorm 643107 dasatinib. RxNorm 643105 dasatinib"
    },
    {
      "item_id": "openfda_label:0b5ab22e-c78a-4429-9a76-a4ba2d11fcde",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "AZELAIC ACID",
      "summary": "1 INDICATIONS AND USAGE Azelaic acid gel, 15% is indicated for topical treatment of the inflammatory papules and pustules of mild to moderate rosacea. Limitations of Use Although some reduction of erythema which was present in patients with papules and pustules of rosacea",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0b5ab22e-c78a-4429-9a76-a4ba2d11fcde",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:0f3234b2-806e-4fab-99f5-b7d15177565b",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "SITAGLIPTIN",
      "summary": "Label updated in the openFDA drug label index.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0f3234b2-806e-4fab-99f5-b7d15177565b",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 593411 sitagliptin"
    },
    {
      "item_id": "openfda_label:28c8a6c6-ffe4-40ed-816c-bd9e23464e4e",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "CALCIUM CHLORIDE",
      "summary": "1 INDICATIONS AND USAGE Calcium chloride injection is indicated for the treatment of adult and pediatric patients with acute symptomatic hypocalcemia. Limitations of Use The safety and effectiveness of calcium chloride injection for long-term use has not been established.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=28c8a6c6-ffe4-40ed-816c-bd9e23464e4e",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:327a798d-fb6b-4045-b9df-24acb130efb8",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "SITAGLIPTIN",
      "summary": "1 INDICATIONS AND USAGE Sitagliptin tablets are indicated as an adjunct to diet and exercise to improve glycemic control in adults with type 2 diabetes mellitus. Limitations of Use Sitagliptin tablets should not be used in patients with type 1 diabetes. Sitagliptin tablets have",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=327a798d-fb6b-4045-b9df-24acb130efb8",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Diabetes and metabolism",
      "code_label": "ICD-10 E10.9 Type 1 diabetes mellitus without complications. E11.9 Type 2 diabetes mellitus without complications. RxNorm 593411 sitagliptin"
    },
    {
      "item_id": "openfda_label:3e5e9975-6f36-42e4-ab46-0e75dda83592",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-11-25T00:00:00Z",
      "title": "Zyvox (LINEZOLID)",
      "summary": "1 INDICATIONS AND USAGE ZYVOX is an oxazolidinone-class antibacterial indicated in adults and children for the treatment of the following infections caused by susceptible Gram-positive bacteria: Nosocomial pneumonia ( 1.1 ), Community-acquired pneumonia ( 1.2 ), Complicated skin",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3e5e9975-6f36-42e4-ab46-0e75dda83592",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Lung",
      "code_label": "ICD-10 J18.9 Pneumonia unspecified organism. RxNorm 190376 linezolid. RxNorm 11124 vancomycin"
    }
  ],
  "areas": [
    {
      "area": "Diabetes and metabolism",
      "item_count": 10
    },
    {
      "area": "Heart and vessels",
      "item_count": 10
    },
    {
      "area": "Mental health",
      "item_count": 8
    },
    {
      "area": "Brain and nerves",
      "item_count": 5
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
      "area": "Lung",
      "item_count": 1
    },
    {
      "area": "Skin",
      "item_count": 1
    },
    {
      "area": "Not coded",
      "item_count": 230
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
      "item_count": 8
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
      "item_count": 79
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
      "item_count": 9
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
      "item_count": 6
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
      "item_count": 80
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
  "generated_at": "2026-12-01T01:32:11Z"
};
