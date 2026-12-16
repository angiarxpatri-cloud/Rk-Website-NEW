# Permissions matrix

| Role | Content | Approve | Publish | Leads/quotes | Staff/audit/backup |
|---|---|---|---|---|---|
| super_admin | all | yes, not own sensitive changes | yes | all | yes (backup instructions only) |
| website_admin | view/create/edit/submit/archive/restore/export except settings/SEO | no | yes for allowed modules | view/edit/export | no |
| editor | editorial subset view/create/edit/submit; media upload | no | no | no | no |
| compliance | view all content modules | yes, not own sensitive changes | no | no | no |
| sales | no content access | no | no | view/edit/export | no |
| viewer | content view only | no | no | no | no |

Every signed-in role has dashboard/profile access. Website administrator and editor can upload/download private media; super also. Roles are fixed and checked on server. Do not use this implementation as a validated GxP or regulated records system; formal validation is not complete. Per-record lead ownership enforcement and configurable permissions are pending; lead roles currently access all business leads of permitted type.
