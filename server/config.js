export const APP_CONFIG = {
  "slug": "exceptionstuff",
  "name": "ExceptionStuff",
  "description": "Self-hosted policy exception governance with exceptions, risks, controls, approvals, renewals, policies, analytics, audit history, and open exports.",
  "port": 4192,
  "dataEnv": "EXCEPTIONSTUFF_DATA",
  "dataFile": "exceptionstuff.json",
  "primaryCollection": "exceptions",
  "primaryLabel": "Exception",
  "displayDateField": "expiryDate",
  "theme": {
    "accent": "#d97706",
    "accentDark": "#b45309",
    "highlight": "#059669",
    "danger": "#dc2626"
  },
  "workspaceFields": [
    {
      "name": "organizationName",
      "label": "Organization",
      "type": "text",
      "required": true
    },
    {
      "name": "exceptionPolicy",
      "label": "Exception policy",
      "type": "textarea",
      "required": true
    },
    {
      "name": "renewalCadence",
      "label": "Renewal cadence",
      "type": "text",
      "required": true
    },
    {
      "name": "policyAreas",
      "label": "Policy areas",
      "type": "tags",
      "required": true
    },
    {
      "name": "owners",
      "label": "Owners",
      "type": "tags",
      "required": true
    }
  ],
  "collections": [
    {
      "key": "exceptions",
      "label": "Exceptions",
      "navLabel": "Exceptions",
      "singular": "Exception",
      "prefix": "exc",
      "description": "Policy exceptions with requester, owner, status, risk rating, expiry, justification, and tags.",
      "displayField": "title",
      "defaultSort": "expiryDate:asc",
      "filters": [
        "status",
        "riskRating",
        "policyArea"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Exception",
          "type": "text",
          "required": true
        },
        {
          "name": "policyArea",
          "label": "Policy area",
          "type": "select",
          "options": [
            "Security",
            "Privacy",
            "Finance",
            "HR",
            "Operations"
          ],
          "required": true
        },
        {
          "name": "requester",
          "label": "Requester",
          "type": "text",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Draft",
            "Pending approval",
            "Approved",
            "Renewal review",
            "Closed"
          ],
          "required": true
        },
        {
          "name": "riskRating",
          "label": "Risk rating",
          "type": "select",
          "options": [
            "Low",
            "Medium",
            "High",
            "Critical"
          ],
          "required": true
        },
        {
          "name": "expiryDate",
          "label": "Expiry date",
          "type": "date",
          "required": true
        },
        {
          "name": "justification",
          "label": "Justification",
          "type": "textarea",
          "required": true
        },
        {
          "name": "tags",
          "label": "Tags",
          "type": "tags"
        }
      ]
    },
    {
      "key": "risks",
      "label": "Risks",
      "navLabel": "Risks",
      "singular": "Risk",
      "prefix": "rsk",
      "description": "Risk records tied to exceptions with impact, likelihood, scores, treatment, and notes.",
      "displayField": "title",
      "defaultSort": "residualScore:desc",
      "filters": [
        "impact",
        "likelihood",
        "treatment"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Risk",
          "type": "text",
          "required": true
        },
        {
          "name": "exceptionId",
          "label": "Exception",
          "type": "relation",
          "collection": "exceptions",
          "required": true
        },
        {
          "name": "impact",
          "label": "Impact",
          "type": "select",
          "options": [
            "Low",
            "Medium",
            "High",
            "Critical"
          ],
          "required": true
        },
        {
          "name": "likelihood",
          "label": "Likelihood",
          "type": "select",
          "options": [
            "Rare",
            "Possible",
            "Likely",
            "Expected"
          ],
          "required": true
        },
        {
          "name": "inherentScore",
          "label": "Inherent score",
          "type": "number",
          "required": true
        },
        {
          "name": "residualScore",
          "label": "Residual score",
          "type": "number",
          "required": true
        },
        {
          "name": "treatment",
          "label": "Treatment",
          "type": "select",
          "options": [
            "Accept",
            "Mitigate",
            "Transfer",
            "Avoid"
          ],
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "controls",
      "label": "Controls",
      "navLabel": "Controls",
      "singular": "Control",
      "prefix": "ctl",
      "description": "Compensating controls with evidence, owner, verification status, next test date, and notes.",
      "displayField": "title",
      "defaultSort": "nextTestDate:asc",
      "filters": [
        "verificationStatus",
        "owner",
        "exceptionId"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Control",
          "type": "text",
          "required": true
        },
        {
          "name": "exceptionId",
          "label": "Exception",
          "type": "relation",
          "collection": "exceptions",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "verificationStatus",
          "label": "Verification",
          "type": "select",
          "options": [
            "Not tested",
            "Scheduled",
            "Verified",
            "Failed"
          ],
          "required": true
        },
        {
          "name": "evidenceLocation",
          "label": "Evidence location",
          "type": "url",
          "required": true
        },
        {
          "name": "nextTestDate",
          "label": "Next test date",
          "type": "date",
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "approvals",
      "label": "Approvals",
      "navLabel": "Approvals",
      "singular": "Approval",
      "prefix": "apr",
      "description": "Approval steps with approver, stage, decision, due date, and comments.",
      "displayField": "title",
      "defaultSort": "dueDate:asc",
      "filters": [
        "stage",
        "decision",
        "approver"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Approval",
          "type": "text",
          "required": true
        },
        {
          "name": "exceptionId",
          "label": "Exception",
          "type": "relation",
          "collection": "exceptions",
          "required": true
        },
        {
          "name": "approver",
          "label": "Approver",
          "type": "text",
          "required": true
        },
        {
          "name": "stage",
          "label": "Stage",
          "type": "select",
          "options": [
            "Owner review",
            "Risk review",
            "Legal review",
            "Executive review"
          ],
          "required": true
        },
        {
          "name": "decision",
          "label": "Decision",
          "type": "select",
          "options": [
            "Pending",
            "Approved",
            "Rejected",
            "Needs changes"
          ],
          "required": true
        },
        {
          "name": "dueDate",
          "label": "Due date",
          "type": "date",
          "required": true
        },
        {
          "name": "comments",
          "label": "Comments",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "renewals",
      "label": "Renewals",
      "navLabel": "Renewals",
      "singular": "Renewal",
      "prefix": "ren",
      "description": "Renewal reviews and attestations before exceptions expire.",
      "displayField": "title",
      "defaultSort": "dueDate:asc",
      "filters": [
        "status",
        "reviewer",
        "exceptionId"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Renewal",
          "type": "text",
          "required": true
        },
        {
          "name": "exceptionId",
          "label": "Exception",
          "type": "relation",
          "collection": "exceptions",
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Not started",
            "In review",
            "Attested",
            "Expired",
            "Closed"
          ],
          "required": true
        },
        {
          "name": "dueDate",
          "label": "Due date",
          "type": "date",
          "required": true
        },
        {
          "name": "reviewer",
          "label": "Reviewer",
          "type": "text",
          "required": true
        },
        {
          "name": "attestation",
          "label": "Attestation",
          "type": "textarea",
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "policies",
      "label": "Policies",
      "navLabel": "Policies",
      "singular": "Policy",
      "prefix": "pol",
      "description": "Source policies with area, owner, version, effective date, review status, and source location.",
      "displayField": "title",
      "defaultSort": "effectiveDate:desc",
      "filters": [
        "area",
        "reviewStatus",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Policy",
          "type": "text",
          "required": true
        },
        {
          "name": "area",
          "label": "Area",
          "type": "select",
          "options": [
            "Security",
            "Privacy",
            "Finance",
            "HR",
            "Operations"
          ],
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "version",
          "label": "Version",
          "type": "text",
          "required": true
        },
        {
          "name": "effectiveDate",
          "label": "Effective date",
          "type": "date",
          "required": true
        },
        {
          "name": "reviewStatus",
          "label": "Review status",
          "type": "select",
          "options": [
            "Current",
            "Review due",
            "Under revision",
            "Retired"
          ],
          "required": true
        },
        {
          "name": "sourceLocation",
          "label": "Source location",
          "type": "url",
          "required": true
        }
      ]
    }
  ],
  "metrics": [
    {
      "key": "activeExceptions",
      "label": "Active exceptions",
      "type": "countWhere",
      "collection": "exceptions",
      "where": {
        "status": {
          "not": "Closed"
        }
      },
      "helper": "Exceptions still under governance"
    },
    {
      "key": "highRisk",
      "label": "High or critical",
      "type": "countWhere",
      "collection": "exceptions",
      "where": {
        "riskRating": [
          "High",
          "Critical"
        ]
      },
      "helper": "Exception risk requiring close review"
    },
    {
      "key": "pendingApprovals",
      "label": "Pending approvals",
      "type": "countWhere",
      "collection": "approvals",
      "where": {
        "decision": "Pending"
      },
      "helper": "Approval steps waiting on owners"
    },
    {
      "key": "expiringSoon",
      "label": "Expiring soon",
      "type": "dueSoon",
      "collection": "exceptions",
      "dateField": "expiryDate",
      "days": 30,
      "helper": "Exceptions expiring in 30 days"
    },
    {
      "key": "verifiedControls",
      "label": "Verified controls",
      "type": "percentWhere",
      "collection": "controls",
      "where": {
        "verificationStatus": "Verified"
      },
      "format": "percent",
      "helper": "Compensating controls verified"
    },
    {
      "key": "residualRisk",
      "label": "Residual risk",
      "type": "sum",
      "collection": "risks",
      "field": "residualScore",
      "helper": "Total residual score across active risks"
    }
  ],
  "actions": [
    {
      "key": "sendRenewal",
      "label": "Start renewal",
      "collection": "exceptions",
      "type": "set",
      "field": "status",
      "activity": "moved exception into renewal review",
      "value": "Renewal review"
    },
    {
      "key": "approveException",
      "label": "Approve exception",
      "collection": "exceptions",
      "type": "set",
      "field": "status",
      "activity": "approved policy exception",
      "value": "Approved"
    },
    {
      "key": "verifyControl",
      "label": "Verify control",
      "collection": "controls",
      "type": "set",
      "field": "verificationStatus",
      "activity": "verified compensating control",
      "value": "Verified"
    },
    {
      "key": "approveStep",
      "label": "Approve step",
      "collection": "approvals",
      "type": "set",
      "field": "decision",
      "activity": "approved governance step",
      "value": "Approved"
    }
  ],
  "seeds": {
    "workspace": {
      "id": "workspace_exceptionstuff",
      "organizationName": "Atlas Governance Office",
      "exceptionPolicy": "Every exception needs a business justification, named owner, compensating control, approval chain, expiry date, and renewal review before extension.",
      "renewalCadence": "Review high risk exceptions monthly and all approved exceptions 30 days before expiry.",
      "policyAreas": [
        "Security",
        "Privacy",
        "Finance",
        "Operations"
      ],
      "owners": [
        "T. Nguyen",
        "M. Patel",
        "A. Johnson"
      ],
      "updatedAt": "2026-07-01T13:00:00.000Z"
    },
    "session": {
      "userId": "usr_local",
      "userName": "Local GRC Admin",
      "role": "admin"
    },
    "exceptions": [
      {
        "id": "exc_vendor_crypto",
        "title": "Vendor encryption below FIPS 140-2",
        "policyArea": "Security",
        "requester": "Procurement",
        "owner": "T. Nguyen",
        "status": "Pending approval",
        "riskRating": "High",
        "expiryDate": "2026-07-30",
        "justification": "Vendor platform cannot meet FIPS 140-2 before launch; customer data is tokenized and network isolated.",
        "tags": [
          "vendor",
          "encryption"
        ],
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "exc_sod",
        "title": "Segregation of duties gap in finance system",
        "policyArea": "Finance",
        "requester": "Finance Ops",
        "owner": "M. Patel",
        "status": "Approved",
        "riskRating": "High",
        "expiryDate": "2026-08-14",
        "justification": "Temporary staffing shortage requires same user to prepare and approve low-value journal entries.",
        "tags": [
          "finance",
          "access"
        ],
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "exc_retention",
        "title": "Data retention beyond standard policy",
        "policyArea": "Privacy",
        "requester": "Legal Ops",
        "owner": "A. Johnson",
        "status": "Renewal review",
        "riskRating": "Medium",
        "expiryDate": "2026-07-21",
        "justification": "Litigation preservation requires extended retention for scoped records until release notice.",
        "tags": [
          "retention",
          "legal"
        ],
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "risks": [
      {
        "id": "rsk_vendor_crypto",
        "title": "Customer data exposed through weaker vendor crypto",
        "exceptionId": "exc_vendor_crypto",
        "impact": "High",
        "likelihood": "Possible",
        "inherentScore": 16,
        "residualScore": 9,
        "treatment": "Mitigate",
        "notes": "Compensating network isolation and tokenization reduce residual exposure.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "rsk_sod",
        "title": "Unauthorized journal approval",
        "exceptionId": "exc_sod",
        "impact": "High",
        "likelihood": "Rare",
        "inherentScore": 12,
        "residualScore": 6,
        "treatment": "Accept",
        "notes": "Daily detective review limits financial exposure.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "rsk_retention",
        "title": "Excess retention privacy exposure",
        "exceptionId": "exc_retention",
        "impact": "Medium",
        "likelihood": "Possible",
        "inherentScore": 9,
        "residualScore": 5,
        "treatment": "Mitigate",
        "notes": "Legal matter scope and review cadence documented.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "controls": [
      {
        "id": "ctl_vendor_network",
        "title": "Vendor network isolation evidence",
        "exceptionId": "exc_vendor_crypto",
        "owner": "Security Ops",
        "verificationStatus": "Scheduled",
        "evidenceLocation": "./evidence/vendor-network-isolation.pdf",
        "nextTestDate": "2026-07-16",
        "notes": "Architecture review scheduled with vendor security lead.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "ctl_finance_review",
        "title": "Daily journal approval review",
        "exceptionId": "exc_sod",
        "owner": "Finance Control",
        "verificationStatus": "Verified",
        "evidenceLocation": "./evidence/daily-journal-review.csv",
        "nextTestDate": "2026-08-01",
        "notes": "Controller reviews exception report each morning.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "ctl_retention_scope",
        "title": "Legal retention scope review",
        "exceptionId": "exc_retention",
        "owner": "Legal Ops",
        "verificationStatus": "Verified",
        "evidenceLocation": "./evidence/retention-scope-attestation.md",
        "nextTestDate": "2026-07-18",
        "notes": "Scope validated against active hold list.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "approvals": [
      {
        "id": "apr_vendor_risk",
        "title": "Vendor crypto risk approval",
        "exceptionId": "exc_vendor_crypto",
        "approver": "A. Johnson",
        "stage": "Risk review",
        "decision": "Pending",
        "dueDate": "2026-07-12",
        "comments": "Needs updated vendor roadmap before executive review.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "apr_sod_exec",
        "title": "Finance SOD executive approval",
        "exceptionId": "exc_sod",
        "approver": "J. Smith",
        "stage": "Executive review",
        "decision": "Approved",
        "dueDate": "2026-07-05",
        "comments": "Approved for 60 days with weekly evidence packet.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "apr_retention_legal",
        "title": "Retention exception legal review",
        "exceptionId": "exc_retention",
        "approver": "Legal Counsel",
        "stage": "Legal review",
        "decision": "Needs changes",
        "dueDate": "2026-07-10",
        "comments": "Clarify release condition for preserved records.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "renewals": [
      {
        "id": "ren_vendor_crypto",
        "title": "Vendor crypto 30-day renewal",
        "exceptionId": "exc_vendor_crypto",
        "status": "Not started",
        "dueDate": "2026-07-20",
        "reviewer": "T. Nguyen",
        "attestation": "Renewal requires updated vendor roadmap and evidence test results.",
        "notes": "Trigger renewal after control verification.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "ren_sod",
        "title": "Finance SOD monthly attestation",
        "exceptionId": "exc_sod",
        "status": "Attested",
        "dueDate": "2026-08-01",
        "reviewer": "M. Patel",
        "attestation": "Daily review operating effectively with no unresolved exceptions.",
        "notes": "Next review after month-end close.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "ren_retention",
        "title": "Retention extension review",
        "exceptionId": "exc_retention",
        "status": "In review",
        "dueDate": "2026-07-14",
        "reviewer": "A. Johnson",
        "attestation": "Matter remains active; retention extension still required.",
        "notes": "Waiting for counsel confirmation.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "policies": [
      {
        "id": "pol_crypto",
        "title": "SEC-02 Data Encryption",
        "area": "Security",
        "owner": "Security Governance",
        "version": "2026.3",
        "effectiveDate": "2026-04-01",
        "reviewStatus": "Current",
        "sourceLocation": "./policies/sec-02-data-encryption.md",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "pol_sod",
        "title": "FIN-03 Segregation of Duties",
        "area": "Finance",
        "owner": "Finance Control",
        "version": "2026.1",
        "effectiveDate": "2026-02-15",
        "reviewStatus": "Review due",
        "sourceLocation": "./policies/fin-03-sod.md",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "pol_retention",
        "title": "GOV-02 Data Retention",
        "area": "Privacy",
        "owner": "Privacy Office",
        "version": "2026.2",
        "effectiveDate": "2026-03-01",
        "reviewStatus": "Current",
        "sourceLocation": "./policies/gov-02-retention.md",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "activity": [
      {
        "id": "act_exceptionstuff_1",
        "actor": "T. Nguyen",
        "action": "created policy exception",
        "entityType": "exceptions",
        "entityId": "exc_vendor_crypto",
        "metadata": {
          "seeded": true
        },
        "createdAt": "2026-07-03T10:00:00.000Z"
      },
      {
        "id": "act_exceptionstuff_2",
        "actor": "M. Patel",
        "action": "approved governance step",
        "entityType": "approvals",
        "entityId": "apr_sod_exec",
        "metadata": {
          "seeded": true
        },
        "createdAt": "2026-07-04T11:00:00.000Z"
      },
      {
        "id": "act_exceptionstuff_3",
        "actor": "A. Johnson",
        "action": "moved exception into renewal review",
        "entityType": "exceptions",
        "entityId": "exc_retention",
        "metadata": {
          "seeded": true
        },
        "createdAt": "2026-07-05T12:00:00.000Z"
      }
    ]
  }
};
