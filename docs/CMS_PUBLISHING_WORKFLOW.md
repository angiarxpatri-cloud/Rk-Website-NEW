# CMS publishing workflow

Status: **IMPLEMENTED AND VERIFIED** for the existing state machine. A live publish was not performed.

States already implemented: draft, pending, approved, published, archived. Restore returns an archived record to draft. Sensitive modules cannot be approved by their own author. Homepage is sensitive.

New homepage fields use the same actions. They are not published until an authorized role publishes the homepage record. Public pages read only the published object. A draft homepage does not change the live site.

Scheduled publishing is a blog field (`publishAt`) already on the module. This pass did not add a scheduler process, so a future date does not publish by itself.
