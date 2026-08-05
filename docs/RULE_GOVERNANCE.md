# SLSI / EDB rule governance

Owner: unassigned  
Current ruleset: `draft-2026-08`  
Release state: blocked pending domain review

The JSON rules are executable product requirements, but their wording and editions have not been approved by SLSI, EDB, legal counsel or a qualified export-compliance specialist. The app stores the ruleset version with every analysis and returns `needs_domain_review` for every source.

Each rule review must record: rule ID, authority, official URL, document/standard number, edition, effective date, section/page, applicability, evidence required, severity rationale, reviewer and approval date. A production ruleset requires complete records and second-reviewer sign-off.

Version rules instead of overwriting them. Historical analyses must retain their ruleset version. Every changed check needs both passing- and failing-evidence tests.
