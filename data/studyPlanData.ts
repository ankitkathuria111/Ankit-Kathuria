import { StudyDay, Subject } from '../types';

export const studyPlan: StudyDay[] = [
  // Week 1: Core Concepts
  { day: 1, tasks: [{ subject: Subject.FR, topic: "Framework, Ind AS 1, 34, 7" }, { subject: Subject.AFM, topic: "Financial Policy & Corporate Strategy" }] },
  { day: 2, tasks: [{ subject: Subject.FR, topic: "Ind AS 115, 8, 10" }, { subject: Subject.AUDIT, topic: "Auditing Standards, Statements & Guidance Notes" }] },
  { day: 3, tasks: [{ subject: Subject.AFM, topic: "Risk Management" }, { subject: Subject.AUDIT, topic: "Audit Planning, Strategy and Execution" }] },
  { day: 4, tasks: [{ subject: Subject.FR, topic: "Ind AS 12, 16, 2" }, { subject: Subject.AFM, topic: "Security Analysis" }] },
  { day: 5, tasks: [{ subject: Subject.FR, topic: "Ind AS 116 (Leases)" }, { subject: Subject.AUDIT, topic: "Risk Assessment and Internal Control" }] },
  { day: 6, tasks: [{ subject: Subject.AFM, topic: "Security Valuation" }, { subject: Subject.AUDIT, topic: "Special Aspects of Auditing in an Automated Environment" }] },
  { day: 7, isRevisionDay: true, tasks: [{ subject: Subject.REVISION, topic: "Weekly Revision - All Subjects" }] },

  // Week 2: Asset/Liability Standards & Portfolio
  { day: 8, tasks: [{ subject: Subject.FR, topic: "Ind AS 38, 40, 101" }, { subject: Subject.AFM, topic: "Portfolio Management" }] },
  { day: 9, tasks: [{ subject: Subject.FR, topic: "Ind AS 102 (Share-based Payments)" }, { subject: Subject.AUDIT, topic: "Audit of Banks" }] },
  { day: 10, tasks: [{ subject: Subject.AFM, topic: "Securitization" }, { subject: Subject.AUDIT, topic: "Audit of Insurance Companies" }] },
  { day: 11, tasks: [{ subject: Subject.FR, topic: "Ind AS 21, 24" }, { subject: Subject.AFM, topic: "Startup Finance" }] },
  { day: 12, tasks: [{ subject: Subject.FR, topic: "Practice Manual on recent Ind AS" }, { subject: Subject.AUDIT, topic: "Audit of PSUs" }] },
  { day: 13, tasks: [{ subject: Subject.AFM, topic: "Derivatives Analysis and Valuation" }, { subject: Subject.AUDIT, topic: "Professional Ethics" }] },
  { day: 14, isRevisionDay: true, tasks: [{ subject: Subject.REVISION, topic: "Weekly Revision & Practice Manual" }] },

  // Week 3: Group Accounts & Advanced AFM
  { day: 15, tasks: [{ subject: Subject.FR, topic: "Ind AS 103: Business Combinations" }, { subject: Subject.AFM, topic: "Foreign Exchange Exposure and Risk Management" }] },
  { day: 16, tasks: [{ subject: Subject.FR, topic: "Ind AS 110: Consolidated Financial Statements" }, { subject: Subject.AUDIT, topic: "Liabilities of Auditor" }] },
  { day: 17, tasks: [{ subject: Subject.AFM, topic: "International Financial Management" }, { subject: Subject.AUDIT, topic: "Peer Review & Quality Review" }] },
  { day: 18, tasks: [{ subject: Subject.FR, topic: "Ind AS 111, 28, 27" }, { subject: Subject.AFM, topic: "Interest Rate Risk Management" }] },
  { day: 19, tasks: [{ subject: Subject.FR, topic: "Consolidation practical problems" }, { subject: Subject.AUDIT, topic: "Forensic Audit" }] },
  { day: 20, tasks: [{ subject: Subject.AFM, topic: "Corporate Valuation" }, { subject: Subject.AUDIT, topic: "Internal Audit" }] },
  { day: 21, isRevisionDay: true, tasks: [{ subject: Subject.MOCK_TEST, topic: "Mock Test for FR (Part Syllabus)" }, { subject: Subject.REVISION, topic: "Weekly Revision" }] },

  // Week 4: Complex Areas & Audit Practice
  { day: 22, tasks: [{ subject: Subject.FR, topic: "Ind AS 33, 108" }, { subject: Subject.AFM, topic: "Practice Questions on Valuation & Forex" }] },
  { day: 23, tasks: [{ subject: Subject.FR, topic: "CSR, Integrated Reporting" }, { subject: Subject.AUDIT, topic: "Management and Operational Audit" }] },
  { day: 24, tasks: [{ subject: Subject.AFM, topic: "Advanced Capital Budgeting" }, { subject: Subject.AUDIT, topic: "Due Diligence, Investigation" }] },
  { day: 25, tasks: [{ subject: Subject.FR, topic: "Financial Instruments: Ind AS 32, 109, 107 - Part 1" }, { subject: Subject.AFM, topic: "Mergers, Acquisitions & Restructuring" }] },
  { day: 26, tasks: [{ subject: Subject.FR, topic: "Financial Instruments - Part 2 & practical problems" }, { subject: Subject.AUDIT, topic: "Audit of NBFCs" }] },
  { day: 27, tasks: [{ subject: Subject.AFM, topic: "Practice on M&A" }, { subject: Subject.AUDIT, topic: "Practice Manual & Case Studies on Ethics" }] },
  { day: 28, isRevisionDay: true, tasks: [{ subject: Subject.REVISION, topic: "Weekly Revision & RTPs" }] },

  // Week 5: First Revision Cycle
  { day: 29, tasks: [{ subject: Subject.FR, topic: "Revision: Ind AS 1, 34, 7, 115, 8, 10, 12, 16" }, { subject: Subject.AUDIT, topic: "Revision: Standards & Ethics" }] },
  { day: 30, tasks: [{ subject: Subject.AFM, topic: "Revision: Financial Policy, Risk Mgt, Security Analysis" }, { subject: Subject.FR, topic: "Revision: Ind AS 2, 116, 38, 40, 101, 102" }] },
  { day: 31, tasks: [{ subject: Subject.AUDIT, topic: "Revision: Planning, Control, Automated Env." }, { subject: Subject.AFM, topic: "Revision: Security Valuation, Portfolio, Securitization" }] },
  { day: 32, tasks: [{ subject: Subject.FR, topic: "Revision: Business Combinations & Consolidation" }, { subject: Subject.AUDIT, topic: "Revision: Audit of Banks, Insurance, PSUs" }] },
  { day: 33, tasks: [{ subject: Subject.AFM, topic: "Revision: Startup Finance, Derivatives, Forex" }, { subject: Subject.FR, topic: "Practice Manual on revised topics" }] },
  { day: 34, tasks: [{ subject: Subject.AUDIT, topic: "Case Studies and Ethics questions" }, { subject: Subject.AFM, topic: "Practice Manual on revised topics" }] },
  { day: 35, isRevisionDay: true, tasks: [{ subject: Subject.MOCK_TEST, topic: "Mock Test for AFM (Part Syllabus)" }, { subject: Subject.REVISION, topic: "Catch-up day" }] },

  // Week 6: Completing First Revision
  { day: 36, tasks: [{ subject: Subject.FR, topic: "Revision: Financial Instruments, CSR, Integrated Reporting" }, { subject: Subject.AUDIT, topic: "Revision: Liabilities, Peer Review, Forensic, Internal Audit" }] },
  { day: 37, tasks: [{ subject: Subject.AFM, topic: "Revision: Int'l FM, Interest Rate Risk, Corp Valuation" }, { subject: Subject.FR, topic: "Full Syllabus Question Practice" }] },
  { day: 38, tasks: [{ subject: Subject.AUDIT, topic: "Revision: Management Audit, Due Diligence, NBFCs" }, { subject: Subject.AFM, topic: "Revision: M&A, Advanced Capital Budgeting" }] },
  { day: 39, tasks: [{ subject: Subject.FR, topic: "Go through Amendments & Case Laws" }, { subject: Subject.AUDIT, topic: "Go through Amendments & Case Laws" }] },
  { day: 40, tasks: [{ subject: Subject.AFM, topic: "Go through Amendments & Case Laws" }, { subject: Subject.REVISION, topic: "Solve past 2-3 attempt papers" }] },
  { day: 41, tasks: [{ subject: Subject.FR, topic: "Quick Revision of entire syllabus" }, { subject: Subject.AFM, topic: "Quick Revision of entire syllabus" }] },
  { day: 42, isRevisionDay: true, tasks: [{ subject: Subject.MOCK_TEST, topic: "Mock Test for Audit (Part Syllabus)" }, { subject: Subject.AUDIT, topic: "Quick Revision of entire syllabus" }] },

  // Week 7: Second Revision & Full Mocks
  { day: 43, tasks: [{ subject: Subject.FR, topic: "Full Syllabus Second Revision - Part 1" }] },
  { day: 44, tasks: [{ subject: Subject.FR, topic: "Full Syllabus Second Revision - Part 2" }] },
  { day: 45, isRevisionDay: true, tasks: [{ subject: Subject.MOCK_TEST, topic: "Full Syllabus Mock Test: Financial Reporting" }] },
  { day: 46, tasks: [{ subject: Subject.AFM, topic: "Full Syllabus Second Revision - Part 1" }] },
  { day: 47, tasks: [{ subject: Subject.AFM, topic: "Full Syllabus Second Revision - Part 2" }] },
  { day: 48, isRevisionDay: true, tasks: [{ subject: Subject.MOCK_TEST, topic: "Full Syllabus Mock Test: Adv. Financial Mgt." }] },
  { day: 49, tasks: [{ subject: Subject.REVISION, topic: "Analyze Mock performance & Revise weak areas (FR & AFM)" }] },

  // Week 8: Final Polish & Audit Revision
  { day: 50, tasks: [{ subject: Subject.AUDIT, topic: "Full Syllabus Second Revision - Part 1" }] },
  { day: 51, tasks: [{ subject: Subject.AUDIT, topic: "Full Syllabus Second Revision - Part 2" }] },
  { day: 52, isRevisionDay: true, tasks: [{ subject: Subject.MOCK_TEST, topic: "Full Syllabus Mock Test: Auditing" }] },
  { day: 53, tasks: [{ subject: Subject.REVISION, topic: "Analyze Audit Mock & Revise weak areas" }] },
  { day: 54, tasks: [{ subject: Subject.FR, topic: "Final Touch-up Revision (Focus on key areas)" }] },
  { day: 55, tasks: [{ subject: Subject.AFM, topic: "Final Touch-up Revision (Formulae & Concepts)" }] },
  { day: 56, tasks: [{ subject: Subject.AUDIT, topic: "Final Touch-up Revision (Keywords & Limits)" }] },
  
  // Last Days: Full Group Mocks
  { day: 57, isRevisionDay: true, tasks: [{ subject: Subject.MOCK_TEST, topic: "Full Group Mock - Paper 1: FR" }] },
  { day: 58, isRevisionDay: true, tasks: [{ subject: Subject.MOCK_TEST, topic: "Full Group Mock - Paper 2: AFM" }] },
  { day: 59, isRevisionDay: true, tasks: [{ subject: Subject.MOCK_TEST, topic: "Full Group Mock - Paper 3: Audit" }] },
  { day: 60, isRevisionDay: true, tasks: [{ subject: Subject.REVISION, topic: "Relax, Review Summary Notes, Stay Calm" }] }
];
