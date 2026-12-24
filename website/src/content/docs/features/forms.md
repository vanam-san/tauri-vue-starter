---
title: Forms Playground
description: Three validated forms with conditional fields and dynamic rows.
---

Three forms built with VeeValidate and Zod. Each shows its errors, loading and success states, and
the page prints the validated values after you submit.

![Registration and checkout forms side by side](../../../../../doc/screenshots/desktop/forms.webp)

| Form | What it demonstrates |
|---|---|
| Registration | A username check that runs asynchronously (try `admin`), and two passwords that must match |
| Checkout | Fields that appear and validate based on earlier choices, such as delivery or pickup |
| Team invite | Rows you can add and remove, with checks per row and for the whole list |

Nothing is sent anywhere; submitting is simulated.

## Build your own

1. Describe the values and rules as a Zod schema. The examples are in `src/data/formSchemas.ts`.
2. Pass it to `useForm` with `toTypedSchema`.
3. Show each message with `FieldError` and set `aria-invalid` on the control.

The forms in `src/pages/forms/FormsPage.vue` are complete examples to copy from.

:::note
Zod stays on version 3, because `@vee-validate/zod` doesn't support version 4 yet.
:::
