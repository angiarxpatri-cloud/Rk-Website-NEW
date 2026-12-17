# Visual page builder

Status: **PARTIAL**

The admin content editor remains the page builder. It edits schema fields for each module, saves a draft, and follows the existing submit, approve, and publish actions. History is stored on the content document.

Homepage sections can be shown or hidden from approved switches. They cannot be reordered by dragging, duplicated as new executable blocks, or replaced with custom HTML. Desktop, tablet, and mobile preview frames were not added. The public site is the preview after publication. Drafts stay off the public query, which only reads `published` objects.

Arbitrary HTML and JavaScript are rejected by the existing strict field validation.
