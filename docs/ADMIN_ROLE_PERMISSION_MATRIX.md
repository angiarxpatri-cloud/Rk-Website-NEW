# Admin role permission matrix

Status: **IMPLEMENTED AND VERIFIED** in source and unit tests. The names below are the roles already stored. They were not renamed.

| Role | Content | Publish | Enquiries | Media | Users and audit |
| --- | --- | --- | --- | --- | --- |
| super_admin | All modules | Yes | Yes | Yes | Yes |
| website_admin | All except settings and SEO | Yes | Yes | Create | No |
| editor | Editorial modules | Submit only | No | Create | No |
| compliance | View and approve | No | No | No | No |
| sales | No content edit | No | View, edit, export | No | Notifications |
| viewer | View | No | No | No | No |

Checks are in `allowed()` and `requirePermission()` on the server. Hiding a button is not the control. A viewer still cannot edit the homepage. An editor still cannot publish it. Tests assert both.
