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
      "as_of": "2026-12-12",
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
      "current_value": 125.0,
      "target_value": 48.0,
      "current_label": "125 hours",
      "target_label": "48 hours",
      "progress_ratio": 0.384,
      "pace_ratio": null,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 2,
      "as_of": "2026-12-12",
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
      "current_value": 0.4163424124513619,
      "target_value": 0.4,
      "current_label": "41.6%",
      "target_label": "40%",
      "progress_ratio": 1.0408560311284047,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 3,
      "as_of": "2026-12-12",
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
      "current_value": 18.0,
      "target_value": 4.0,
      "current_label": "18",
      "target_label": "4",
      "progress_ratio": 4.5,
      "pace_ratio": 0.8571428571428571,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 4,
      "as_of": "2026-12-12",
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
      "fetched_at": "2026-12-12T05:32:22Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-10T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2026-12-12T05:32:22Z",
      "record_count": 70,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2026-12-09T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2026-12-12T05:32:22Z",
      "record_count": 67,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-12-02T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2026-12-12T05:32:22Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-11T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:96609623-528e-4aba-cabe-7254aed816d5",
      "item_id": "openfda_label:96609623-528e-4aba-cabe-7254aed816d5",
      "source_name": "FDA labels",
      "title": "Premarin Vaginal (CONJUGATED ESTROGENS)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=96609623-528e-4aba-cabe-7254aed816d5",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-09T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:205ecf52-8138-44a7-ad9a-b3aa7f4fa11a",
      "item_id": "openfda_label:205ecf52-8138-44a7-ad9a-b3aa7f4fa11a",
      "source_name": "FDA labels",
      "title": "SERTRALINE HYDROCHLORIDE",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=205ecf52-8138-44a7-ad9a-b3aa7f4fa11a",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-07T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:35856cd6-3fc7-2c03-e063-6294a90a2f69",
      "item_id": "openfda_label:35856cd6-3fc7-2c03-e063-6294a90a2f69",
      "source_name": "FDA labels",
      "title": "LOSARTAN POTASSIUM",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=35856cd6-3fc7-2c03-e063-6294a90a2f69",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-07T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:3585b1d3-ccb7-747e-e063-6294a90a4b77",
      "item_id": "openfda_label:3585b1d3-ccb7-747e-e063-6294a90a4b77",
      "source_name": "FDA labels",
      "title": "LOSARTAN POTASSIUM",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3585b1d3-ccb7-747e-e063-6294a90a4b77",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-07T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:3585fdcc-d22a-b0a6-e063-6294a90a9b0c",
      "item_id": "openfda_label:3585fdcc-d22a-b0a6-e063-6294a90a9b0c",
      "source_name": "FDA labels",
      "title": "LOSARTAN POTASSIUM",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3585fdcc-d22a-b0a6-e063-6294a90a9b0c",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-07T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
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
      "item_id": "openfda_label:96609623-528e-4aba-cabe-7254aed816d5",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-09T00:00:00Z",
      "title": "Premarin Vaginal (CONJUGATED ESTROGENS)",
      "summary": "WARNING: ENDOMETRIAL CANCER, CARDIOVASCULAR DISORDERS, BREAST CANCER and PROBABLE DEMENTIA Estrogen-Alone Therapy Endometrial Cancer There is an increased risk of endometrial cancer in a woman with a uterus who uses unopposed estrogens. Adding a progestin to estrogen therapy has",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=96609623-528e-4aba-cabe-7254aed816d5",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Cancer",
      "code_label": "ICD-10 C50.919 Malignant neoplasm of unspecified site of unspecified female breast"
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
      "item_id": "openfda_label:18518154-30ba-48a4-852a-3a7723030071",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-07T00:00:00Z",
      "title": "CEPHALEXIN",
      "summary": "1 INDICATIONS AND USAGE Cephalexin is a cephalosporin antibacterial drug indicated for the treatment of the following infections caused by susceptible isolates of designated bacteria: Respiratory tract infection ( 1.1 ) Otitis media ( 1.2 ) Skin and skin structure infections (",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=18518154-30ba-48a4-852a-3a7723030071",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:1914264b-4c95-4066-91ca-b5c91d8b741e",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-07T00:00:00Z",
      "title": "ATORVASTATIN CALCIUM",
      "summary": "1 INDICATIONS AND USAGE Atorvastatin Calcium Tablets are indicated: To reduce the risk of: Myocardial infarction (MI), stroke, revascularization procedures, and angina in adults with multiple risk factors for coronary heart disease (CHD) but without clinically evident CHD MI and",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1914264b-4c95-4066-91ca-b5c91d8b741e",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I21.9 Acute myocardial infarction unspecified. E11.9 Type 2 diabetes mellitus without complications. I50.9 Heart failure unspecified. RxNorm 83367 atorvastatin"
    },
    {
      "item_id": "openfda_label:1c713b59-a628-42e6-b166-ae71c3913284",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-07T00:00:00Z",
      "title": "OXCARBAZEPINE",
      "summary": "1 INDICATIONS AND USAGE Oxcarbazepine tablets are indicated for use as monotherapy or adjunctive therapy in the treatment of partial-onset seizures in adults and as monotherapy in the treatment of partial-onset seizures in pediatric patients aged 4 years and above, and as",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1c713b59-a628-42e6-b166-ae71c3913284",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:205ecf52-8138-44a7-ad9a-b3aa7f4fa11a",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-07T00:00:00Z",
      "title": "SERTRALINE HYDROCHLORIDE",
      "summary": "WARNING: SUICIDAL THOUGHTS AND BEHAVIORS Antidepressants increased the risk of suicidal thoughts and behavior in pediatric and young adult patients in short-term studies. Closely monitor all antidepressant-treated patients for clinical worsening, and for emergence of suicidal",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=205ecf52-8138-44a7-ad9a-b3aa7f4fa11a",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. F41.9 Anxiety disorder unspecified. R45.851 Suicidal ideations. RxNorm 36437 sertraline"
    },
    {
      "item_id": "openfda_label:21bfa28f-20df-43fd-bb80-b720d3b40696",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-07T00:00:00Z",
      "title": "CLONIDINE HYDROCHLORIDE",
      "summary": "INDICATIONS AND USAGE Clonidine hydrochloride tablets are indicated in the treatment of hypertension. Clonidine hydrochloride tablets may be employed alone or concomitantly with other antihypertensive agents.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=21bfa28f-20df-43fd-bb80-b720d3b40696",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension. RxNorm 2599 clonidine"
    },
    {
      "item_id": "openfda_label:2a8010dc-700f-45d3-94ca-ebe4a51acc1b",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-07T00:00:00Z",
      "title": "AZITHROMYCIN",
      "summary": "1 INDICATIONS AND USAGE Azithromycin tablets are a macrolide antibacterial drug indicated for treatment of patients with mild to moderate infections caused by susceptible strains of the designated microorganisms in the specific conditions listed below: Acute bacterial",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2a8010dc-700f-45d3-94ca-ebe4a51acc1b",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 18631 azithromycin"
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
      "area": "Cancer",
      "item_count": 2
    },
    {
      "area": "Diabetes and metabolism",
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
      "area": "Bone and joint",
      "item_count": 1
    },
    {
      "area": "Brain and nerves",
      "item_count": 1
    },
    {
      "area": "Not coded",
      "item_count": 220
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
      "item_count": 8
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
      "item_count": 33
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
      "item_count": 37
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
      "item_count": 70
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
  "generated_at": "2026-12-12T05:32:22Z"
};
