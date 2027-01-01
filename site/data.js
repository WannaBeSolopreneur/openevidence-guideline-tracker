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
      "as_of": "2027-01-01",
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
      "current_value": 79.0,
      "target_value": 48.0,
      "current_label": "79 hours",
      "target_label": "48 hours",
      "progress_ratio": 0.6075949367088608,
      "pace_ratio": null,
      "status": "behind",
      "status_label": "Behind",
      "sort_order": 2,
      "as_of": "2027-01-01",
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
      "current_value": 0.4246031746031746,
      "target_value": 0.4,
      "current_label": "42.5%",
      "target_label": "40%",
      "progress_ratio": 1.0615079365079365,
      "pace_ratio": null,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 3,
      "as_of": "2027-01-01",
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
      "current_value": 33.0,
      "target_value": 4.0,
      "current_label": "33",
      "target_label": "4",
      "progress_ratio": 8.25,
      "pace_ratio": 0.7142857142857143,
      "status": "on_track",
      "status_label": "On track",
      "sort_order": 4,
      "as_of": "2027-01-01",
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
      "fetched_at": "2027-01-01T19:37:37Z",
      "record_count": 40,
      "ok": 1,
      "note": "CDC media collection 342778, the live MMWR collection.",
      "latest_published_at": "2026-12-29T00:00:00Z"
    },
    {
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "fetched_at": "2027-01-01T19:37:37Z",
      "record_count": 64,
      "ok": 1,
      "note": "openFDA drug labels, prescription products, plus boxed warnings.",
      "latest_published_at": "2027-01-01T00:00:00Z"
    },
    {
      "source_id": "openfda_enforcement",
      "source_name": "FDA recalls",
      "fetched_at": "2027-01-01T19:37:37Z",
      "record_count": 68,
      "ok": 1,
      "note": "openFDA drug enforcement. The link is the openFDA record.",
      "latest_published_at": "2026-12-16T00:00:00Z"
    },
    {
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "fetched_at": "2027-01-01T19:37:37Z",
      "record_count": 80,
      "ok": 1,
      "note": "FDA, CDC, CMS, and HHS documents that match guidance or recommendation.",
      "latest_published_at": "2026-12-31T00:00:00Z"
    }
  ],
  "actions": [
    {
      "action_id": "openfda_label:08f3c11c-9ba0-4c53-bf31-264725e611ea",
      "item_id": "openfda_label:08f3c11c-9ba0-4c53-bf31-264725e611ea",
      "source_name": "FDA labels",
      "title": "Fluoxetine (FLUOXETINE HYDROCHLORIDE)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08f3c11c-9ba0-4c53-bf31-264725e611ea",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-29T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 1
    },
    {
      "action_id": "openfda_label:257b9287-4167-4bda-bcf4-16d589b8deac",
      "item_id": "openfda_label:257b9287-4167-4bda-bcf4-16d589b8deac",
      "source_name": "FDA labels",
      "title": "HALOPERIDOL",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=257b9287-4167-4bda-bcf4-16d589b8deac",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-29T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 2
    },
    {
      "action_id": "openfda_label:5023a17b-e96a-67d4-e063-6394a90a14a7",
      "item_id": "openfda_label:5023a17b-e96a-67d4-e063-6394a90a14a7",
      "source_name": "FDA labels",
      "title": "LISRAYA (BREPOCITINIB)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5023a17b-e96a-67d4-e063-6394a90a14a7",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-29T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 3
    },
    {
      "action_id": "openfda_label:63c7981e-dbf0-20a7-e063-6294a90a3e99",
      "item_id": "openfda_label:63c7981e-dbf0-20a7-e063-6294a90a3e99",
      "source_name": "FDA labels",
      "title": "INDOMETHACIN",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=63c7981e-dbf0-20a7-e063-6294a90a3e99",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-29T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 4
    },
    {
      "action_id": "openfda_label:9a151528-2fe0-4059-b7b7-fcb4e80a51e3",
      "item_id": "openfda_label:9a151528-2fe0-4059-b7b7-fcb4e80a51e3",
      "source_name": "FDA labels",
      "title": "Fluoxetine (FLUOXETINE HYDROCHLORIDE)",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9a151528-2fe0-4059-b7b7-fcb4e80a51e3",
      "impact_reason": "Boxed warning",
      "published_at": "2026-12-29T00:00:00Z",
      "sentence": "A boxed warning changed on this label. A clinician team should read it.",
      "sort_order": 5
    }
  ],
  "feed": [
    {
      "item_id": "openfda_label:78c329f9-f0c9-486d-9e54-0123699fb9e1",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2027-01-01T00:00:00Z",
      "title": "ZIANA (CLINDAMYCIN PHOSPHATE AND TRETINOIN)",
      "summary": "1 INDICATIONS AND USAGE ZIANA ® is indicated for the topical treatment of acne vulgaris in adults and pediatric patients 12 years of age or older. ZIANA is a combination of clindamycin phosphate, a lincosamide antibiotic, and tretinoin, a retinoid, indicated for the topical",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=78c329f9-f0c9-486d-9e54-0123699fb9e1",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 882550 clindamycin phosphate and tretinoin. RxNorm 882548 clindamycin phosphate and tretinoin. RxNorm 2582 clindamycin"
    },
    {
      "item_id": "openfda_label:e850111f-e713-41a2-9c65-21c517cf5511",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2027-01-01T00:00:00Z",
      "title": "AGGRASTAT (TIROFIBAN)",
      "summary": "1 INDICATIONS AND USAGE AGGRASTAT® is indicated to reduce the rate of thrombotic cardiovascular events (combined endpoint of death, myocardial infarction, or refractory ischemia/repeat cardiac procedure) in patients with non-ST elevation acute coronary syndrome (NSTE-ACS).",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e850111f-e713-41a2-9c65-21c517cf5511",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I21.9 Acute myocardial infarction unspecified. RxNorm 1737468 tirofiban. RxNorm 1737466 tirofiban. RxNorm 1737471 tirofiban"
    },
    {
      "item_id": "openfda_label:fe0ced75-ccbf-4d2e-bd0d-b57e60ab913f",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2027-01-01T00:00:00Z",
      "title": "AGGRASTAT (TIROFIBAN)",
      "summary": "1 INDICATIONS AND USAGE AGGRASTAT® is indicated to reduce the rate of thrombotic cardiovascular events (combined endpoint of death, myocardial infarction, or refractory ischemia/repeat cardiac procedure) in patients with non-ST elevation acute coronary syndrome (NSTE-ACS).",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fe0ced75-ccbf-4d2e-bd0d-b57e60ab913f",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I21.9 Acute myocardial infarction unspecified. RxNorm 1737468 tirofiban. RxNorm 1737466 tirofiban. RxNorm 1737471 tirofiban"
    },
    {
      "item_id": "federal_register:2026-26622",
      "source_id": "federal_register",
      "source_name": "Federal Register",
      "published_at": "2026-12-31T00:00:00Z",
      "title": "Animal Drug User Fees and Fee Waivers and Reductions, Draft Guidance for Industry, Availability",
      "summary": "The Food and Drug Administration (FDA or Agency) is announcing the availability of a draft guidance for industry (GFI) #170 titled \"Animal Drug User Fees and Fee Waivers and Reductions.\" When finalized, this draft document will revise the existing GFI #170 (dated April 2023) by",
      "source_url": "https://www.federalregister.gov/documents/2026/12/31/2026-26622/animal-drug-user-fees-and-fee-waivers-and-reductions-draft-guidance-for-industry-availability",
      "high_impact": 1,
      "impact_reason": "FDA guidance",
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:795ee0e6-bf61-0b79-e053-2a91aa0a4f67",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-31T00:00:00Z",
      "title": "OXYGEN",
      "summary": "Label updated in the openFDA drug label index.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=795ee0e6-bf61-0b79-e053-2a91aa0a4f67",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 312172 oxygen"
    },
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
      "item_id": "openfda_label:08f3c11c-9ba0-4c53-bf31-264725e611ea",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "Fluoxetine (FLUOXETINE HYDROCHLORIDE)",
      "summary": "WARNING: SUICIDAL THOUGHTS AND BEHAVIORS Antidepressants increased the risk of suicidal thoughts and behavior in children, adolescents, and young adults in short-term studies. These studies did not show an increase in the risk of suicidal thoughts and behavior with",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08f3c11c-9ba0-4c53-bf31-264725e611ea",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. R45.851 Suicidal ideations. RxNorm 4493 fluoxetine"
    },
    {
      "item_id": "openfda_label:1d5ec6f9-d58f-4651-a4a1-93fec13fd438",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "DEHYDRATED ALCOHOL",
      "summary": "1 INDICATIONS AND USAGE Dehydrated alcohol injection is indicated to induce controlled cardiac septal infarction to improve exercise capacity in adults with symptomatic hypertrophic obstructive cardiomyopathy who are not candidates for surgical myectomy. Dehydrated alcohol",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1d5ec6f9-d58f-4651-a4a1-93fec13fd438",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:21e2f257-9f2f-49f7-baf1-c3efa32c8380",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "ROCURONIUM BROMIDE",
      "summary": "1 INDICATIONS AND USAGE Rocuronium bromide Injection is indicated for inpatients and outpatients as an adjunct to general anesthesia to facilitate both rapid sequence and routine tracheal intubation, and to provide skeletal muscle relaxation during surgery or mechanical",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=21e2f257-9f2f-49f7-baf1-c3efa32c8380",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": "RxNorm 68139 rocuronium"
    },
    {
      "item_id": "openfda_label:24d1e408-3184-4270-a35e-2151cf81c8e4",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "TIZANIDINE HYDROCHLORIDE",
      "summary": "1 INDICATIONS AND USAGE Tizanidine hydrochloride is indicated for the treatment of spasticity in adults. Tizanidine hydrochloride capsules are a central alpha-2-adrenergic agonist indicated for the treatment of spasticity. ( 1 )",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=24d1e408-3184-4270-a35e-2151cf81c8e4",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:257b9287-4167-4bda-bcf4-16d589b8deac",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "HALOPERIDOL",
      "summary": "WARNING Increased Mortality in Elderly Patients with Dementia-Related Psychosis Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at an increased risk of death. Analyses of seventeen placebo-controlled trials (modal duration of 10 weeks),",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=257b9287-4167-4bda-bcf4-16d589b8deac",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 5093 haloperidol"
    },
    {
      "item_id": "openfda_label:33b84aaa-044d-4c15-bb21-d1ce8674eec9",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "ZONISAMIDE",
      "summary": "INDICATIONS AND USAGE Zonisamide capsules are indicated as adjunctive therapy in the treatment of partial seizures in adults with epilepsy.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=33b84aaa-044d-4c15-bb21-d1ce8674eec9",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Brain and nerves",
      "code_label": "ICD-10 G40.909 Epilepsy unspecified not intractable without status epilepticus"
    },
    {
      "item_id": "openfda_label:4258e437-7e92-4b09-baf1-01cb158cfc05",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "Omlonti (OMIDENEPAG ISOPROPYL)",
      "summary": "1 INDICATIONS AND USAGE Omlonti (omidenepag isopropyl ophthalmic solution) 0.002%, is indicated for the reduction of elevated intraocular pressure (IOP) in patients with open-angle glaucoma or ocular hypertension. Omlonti (omidenepag isopropyl ophthalmic solution) 0.002%, is a",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4258e437-7e92-4b09-baf1-01cb158cfc05",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension"
    },
    {
      "item_id": "openfda_label:5000f95c-c78d-4150-9a69-0ee2943cf2c3",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "ZONISAMIDE",
      "summary": "INDICATIONS AND USAGE Zonisamide capsules are indicated as adjunctive therapy in the treatment of partial seizures in adults with epilepsy.",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5000f95c-c78d-4150-9a69-0ee2943cf2c3",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Brain and nerves",
      "code_label": "ICD-10 G40.909 Epilepsy unspecified not intractable without status epilepticus"
    },
    {
      "item_id": "openfda_label:5023a17b-e96a-67d4-e063-6394a90a14a7",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "LISRAYA (BREPOCITINIB)",
      "summary": "WARNING: SERIOUS INFECTIONS, MORTALITY, MALIGNANCY, MAJOR ADVERSE CARDIOVASCULAR EVENTS, and THROMBOSIS SERIOUS INFECTIONS Patients treated with LISRAYA are at increased risk of developing serious bacterial, fungal, viral, and opportunistic infections that may lead to",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5023a17b-e96a-67d4-e063-6394a90a14a7",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 2751541 brepocitinib. RxNorm 2751547 brepocitinib"
    },
    {
      "item_id": "openfda_label:63b2f648-7786-2cb8-e063-6394a90a558e",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "Dehydrated Alcohol (ALCOHOL)",
      "summary": "1 INDICATIONS AND USAGE Dehydrated alcohol injection is indicated to induce controlled cardiac septal infarction to improve exercise capacity in adults with symptomatic hypertrophic obstructive cardiomyopathy who are not candidates for surgical myectomy. Dehydrated alcohol",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=63b2f648-7786-2cb8-e063-6394a90a558e",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Not coded",
      "code_label": ""
    },
    {
      "item_id": "openfda_label:63c6749c-8a7e-d539-e063-6294a90a2cee",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "PRAZOSIN HYDROCHLORIDE",
      "summary": "INDICATIONS AND USAGE Prazosin hydrochloride capsules are indicated for the treatment of hypertension, to lower blood pressure. Lowering blood pressure reduces the risk of fatal and nonfatal cardiovascular events, primarily strokes and myocardial infarctions. These benefits have",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=63c6749c-8a7e-d539-e063-6294a90a2cee",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Heart and vessels",
      "code_label": "ICD-10 I10 Essential hypertension"
    },
    {
      "item_id": "openfda_label:63c7981e-dbf0-20a7-e063-6294a90a3e99",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "INDOMETHACIN",
      "summary": "WARNING: RISK OF SERIOUS CARDIOVASCULAR AND GASTROINTESTINAL EVENTS WARNING: RISK OF SERIOUS CARDIOVASCULAR AND GASTROINTESTINAL EVENTS See full prescribing information for complete boxed warning. Nonsteroidal anti-inflammatory drugs (NSAIDs) cause an increased risk of serious",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=63c7981e-dbf0-20a7-e063-6294a90a3e99",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Bone and joint",
      "code_label": "ICD-10 M05.9 Rheumatoid arthritis with rheumatoid factor unspecified"
    },
    {
      "item_id": "openfda_label:63c7b04d-1957-3386-e063-6394a90a3a43",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "HYDROXYCHLOROQUINE SULFATE",
      "summary": "1 INDICATIONS AND USAGE Hydroxychloroquine sulfate tablets is an antimalarial and antirheumatic indicated for the: Treatment of uncomplicated malaria due to Plasmodium falciparum, Plasmodium malariae, Plasmodium ovale, and Plasmodium vivax in adult and pediatric patients. ( 1.1",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=63c7b04d-1957-3386-e063-6394a90a3a43",
      "high_impact": 0,
      "impact_reason": null,
      "area": "Bone and joint",
      "code_label": "ICD-10 M05.9 Rheumatoid arthritis with rheumatoid factor unspecified. B54 Unspecified malaria. RxNorm 5521 hydroxychloroquine"
    },
    {
      "item_id": "openfda_label:9a151528-2fe0-4059-b7b7-fcb4e80a51e3",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "Fluoxetine (FLUOXETINE HYDROCHLORIDE)",
      "summary": "WARNING: SUICIDAL THOUGHTS AND BEHAVIORS Antidepressants increased the risk of suicidal thoughts and behavior in children, adolescents, and young adults in short-term studies. These studies did not show an increase in the risk of suicidal thoughts and behavior with",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9a151528-2fe0-4059-b7b7-fcb4e80a51e3",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 F32.9 Major depressive disorder single episode unspecified. R45.851 Suicidal ideations. RxNorm 4493 fluoxetine"
    },
    {
      "item_id": "openfda_label:a7d9d5d1-25ba-4f4e-a990-398c0bf09c7e",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "ARIPIPRAZOLE",
      "summary": "WARNING: INCREASED MORTALITY IN ELDERLY PATIENTS WITH DEMENTIA-RELATED PSYCHOSIS and SUICIDAL THOUGHTS AND BEHAVIORS WITH ANTIDEPRESSANT DRUGS Elderly patients with dementia-related psychosis treated with antipsychotic drugs are at an increased risk of death. Aripiprazole is not",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a7d9d5d1-25ba-4f4e-a990-398c0bf09c7e",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Mental health",
      "code_label": "ICD-10 R45.851 Suicidal ideations. RxNorm 89013 aripiprazole"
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
      "item_id": "openfda_label:ca633c6a-1e58-4faa-8e5d-71f89cefaa01",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "MYCOPHENOLATE MOFETIL",
      "summary": "WARNING: EMBRYOFETAL TOXICITY, MALIGNANCIES and SERIOUS INFECTIONS WARNING: EMBRYOFETAL TOXICITY, MALIGNANCIES and SERIOUS INFECTIONS Use during pregnancy is associated with increased risks of first trimester pregnancy loss and congenital malformations. Avoid if safer treatment",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ca633c6a-1e58-4faa-8e5d-71f89cefaa01",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Not coded",
      "code_label": "RxNorm 265323 mycophenolate"
    },
    {
      "item_id": "openfda_label:f86fab39-bbd9-a51c-e053-6294a90accd0",
      "source_id": "openfda_label",
      "source_name": "FDA labels",
      "published_at": "2026-12-29T00:00:00Z",
      "title": "LEVOTHYROXINE SODIUM",
      "summary": "WARNING: NOT FOR TREATMENT OF OBESITY OR FOR WEIGHT LOSS Thyroid hormones, including levothyroxine sodium tablets, either alone or with other therapeutic agents, should not be used for the treatment of obesity or for weight loss. In euthyroid patients, doses within the range of",
      "source_url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f86fab39-bbd9-a51c-e053-6294a90accd0",
      "high_impact": 1,
      "impact_reason": "Boxed warning",
      "area": "Diabetes and metabolism",
      "code_label": "ICD-10 E03.9 Hypothyroidism unspecified. E66.9 Obesity unspecified. RxNorm 10582 levothyroxine"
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
    }
  ],
  "areas": [
    {
      "area": "Mental health",
      "item_count": 18
    },
    {
      "area": "Heart and vessels",
      "item_count": 13
    },
    {
      "area": "Infection",
      "item_count": 6
    },
    {
      "area": "Bone and joint",
      "item_count": 2
    },
    {
      "area": "Brain and nerves",
      "item_count": 2
    },
    {
      "area": "Diabetes and metabolism",
      "item_count": 2
    },
    {
      "area": "Cancer",
      "item_count": 1
    },
    {
      "area": "Not coded",
      "item_count": 208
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
      "item_count": 12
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
      "item_count": 0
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
      "item_count": 64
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
      "item_count": 9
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
  "generated_at": "2027-01-01T19:37:37Z"
};
