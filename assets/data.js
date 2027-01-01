/* =====================================================================
   KINIDINDEX — registry data layer
   ---------------------------------------------------------------------
   The profession taxonomy is the blueprint's own: the 104 kinships of
   the SKR-VEX CareerKin Boutique Grid (repo index.html), A–Z. Member
   and job records below are the registry's founding illustrative
   records — the same founding members the blueprint itself carries
   (registry.html / recruit.html / profile.html) — rendered by the
   directory, category and job-feed pages. Live member records are
   served from the unified platform database as the registry fills.
   ===================================================================== */
window.KIN_DATA = (function () {
  "use strict";

  var PROFESSIONS = [
    "Accountants", "Architects", "Analysts", "Attorneys",
    "Biologists", "Baristas", "Builders", "Biomedical Techs",
    "Carpenters", "Chefs", "Civil Engineers", "Copywriters",
    "Data Scientists", "Drivers (CDL)", "Dental Hygienists", "Designers",
    "Electricians", "Editors", "Economics Experts", "Event Planners",
    "Financial Advisors", "Foremen", "Fitness Trainers", "Flight Attendants",
    "Graphic Designers", "General Contractors", "Geologists", "Gov Agents",
    "Healthcare Workers", "HR Managers", "Hospitality Staff", "Horticulturists",
    "IT Specialists", "Insurance Agents", "Interior Designers", "Investigators",
    "Janitorial Managers", "Journalists", "Jewelers", "Junior Devs",
    "Kinesiologists", "Kitchen Designers", "Knowledge Officers", "Key Accounts",
    "Logistics Coordinators", "Lawyers", "Landscape Architects", "Lab Techs",
    "Marketing Directors", "Mechanical Engineers", "Medical Assistants", "Machinists",
    "Nurses", "Network Architects", "Nutritionists", "Notaries",
    "Operations Leads", "Optometrists", "Office Admins", "Online Educators",
    "Project Managers", "Plumbers", "Pharmacists", "Photographers",
    "Quality Analysts", "Quantity Surveyors", "Quarry Managers", "QuickBooks Pros",
    "Real Estate Agents", "Recruiters", "Radiologists", "Research Scientists",
    "Software Engineers", "Security Consultants", "Sales Executives", "Social Workers",
    "Technicians", "Truck Drivers", "Teachers", "Translators",
    "UI/UX Designers", "Upholsterers", "Underwriters", "Urban Planners",
    "Veterinarians", "Video Editors", "Virtual Assistants", "Vocal Coaches",
    "Warehouse Leads", "Web Developers", "Writers", "Welders",
    "X-Ray Techs", "Yacht Crew", "Yoga Instructors", "Zoologists"
  ];

  /* Verification tiers (SKR-VEX Protocol):
     1 = Identity (government ID verified)
     2 = Credentials (ID + passport / credential vault)
     3 = Full Proof (ID + credentials + employment history with
         verified geographic coordinates) */
  var MEMBERS = [
    { name: "Marcus Holloway", profession: "Software Engineers", tier: 3, cipher: "4821 7730 5519", vex: "VEX-9982-CA-USA",
      role: "Senior Software Engineer", location: "San Mateo, CA",
      employer: "Sony Interactive Entertainment", coords: "37.5606° N, 122.3255° W", integrity: 98 },
    { name: "Elena Rodriguez", profession: "Architects", tier: 3, cipher: "9034 2218 6640", vex: "VEX-7714-CA-USA",
      role: "Lead Architect", location: "Los Angeles, CA",
      employer: "Studio Meridian", coords: "34.0522° N, 118.2437° W", integrity: 97 },
    { name: "Sarah Jenkins", profession: "Logistics Coordinators", tier: 2, cipher: "6118 0452 9037", vex: "VEX-5520-TN-USA",
      role: "Logistics Coordinator", location: "Memphis, TN",
      employer: "FedEx Global", coords: "35.1495° N, 90.0490° W", integrity: 94 },
    { name: "David Chen", profession: "Project Managers", tier: 1, cipher: "2750 8814 3092", vex: "VEX-3108-TX-USA",
      role: "Project Manager", location: "Plano, TX",
      employer: "Toyota Motors", coords: "33.0198° N, 96.6989° W", integrity: 91 },
    { name: "Alicia Vance", profession: "Nurses", tier: 2, cipher: "7305 1964 8821", vex: "VEX-6641-CA-USA",
      role: "Registered Nurse", location: "San Diego, CA",
      employer: "Scripps Health", coords: "32.7157° N, 117.1611° W", integrity: 95 },
    { name: "James Okafor", profession: "Electricians", tier: 3, cipher: "1592 6647 0285", vex: "VEX-9027-PA-USA",
      role: "Master Electrician", location: "Philadelphia, PA",
      employer: "Keystone Electrical", coords: "39.9526° N, 75.1652° W", integrity: 96 },
    { name: "Priya Raman", profession: "Data Scientists", tier: 3, cipher: "8846 3309 5172", vex: "VEX-4815-WA-USA",
      role: "Senior Data Scientist", location: "Seattle, WA",
      employer: "Microsoft", coords: "47.6740° N, 122.1215° W", integrity: 98 },
    { name: "Tomás Rivera", profession: "Chefs", tier: 2, cipher: "4027 9158 2263", vex: "VEX-2290-IL-USA",
      role: "Executive Chef", location: "Chicago, IL",
      employer: "Meridian Hospitality Group", coords: "41.8781° N, 87.6298° W", integrity: 93 },
    { name: "Grace Adeyemi", profession: "Teachers", tier: 3, cipher: "5561 2074 9908", vex: "VEX-8153-GA-USA",
      role: "Lead Educator", location: "Atlanta, GA",
      employer: "Atlanta Public Schools", coords: "33.7490° N, 84.3880° W", integrity: 99 },
    { name: "Robert Kessler", profession: "Welders", tier: 1, cipher: "3184 5502 7716", vex: "VEX-1046-OH-USA",
      role: "Certified Welder", location: "Cleveland, OH",
      employer: "Great Lakes Fabrication", coords: "41.4993° N, 81.6944° W", integrity: 90 }
  ];

  var TIER_LABEL = {
    1: "Tier 1 · Identity",
    2: "Tier 2 · Credentials",
    3: "Tier 3 · Full Proof"
  };

  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }

  function membersFor(profession) {
    return MEMBERS.filter(function (m) { return m.profession === profession; });
  }

  /* Founding job board: three standing openings per kinship, in the
     blueprint's own job-feed pattern (jobs.html). Live partner
     postings replace these as employers publish through the Partner
     Portal. */
  function jobsFor(profession) {
    var singular = profession.replace(/s$/, "");
    return [
      { title: "Senior " + singular, company: "Global Tech Corp", loc: "Remote / New York, NY", salary: "$120k – $150k", tier: 3 },
      { title: singular + " Lead", company: "Innovation Hub", loc: "Austin, TX", salary: "Competitive", tier: 2 },
      { title: "Junior " + singular, company: "Startup Kin", loc: "Remote", salary: "$70k – $90k", tier: 1 }
    ];
  }

  return {
    PROFESSIONS: PROFESSIONS,
    MEMBERS: MEMBERS,
    TIER_LABEL: TIER_LABEL,
    slug: slug,
    membersFor: membersFor,
    jobsFor: jobsFor
  };
})();
