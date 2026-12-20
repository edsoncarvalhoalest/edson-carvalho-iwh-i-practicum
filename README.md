# Integrating With HubSpot I: Foundations Practicum

This repository is a fork of the [HubSpot Academy starter](https://github.com/HubSpot-Academy/integrating-with-hubspot-i-foundations-practicum). It contains a small Node application that reads and creates records in a HubSpot developer test account.

## Test account and custom object

- Developer test account: `52481411` — IWH Foundations Practicum - Edson Carvalho
- [Integration Projects list view](https://app.hubspot.com/contacts/52481411/objects/2-75207849/views/all/list)
- Custom object type: `2-75207849`
- Custom properties: `name` (single-line string), `status`, `summary`
- The object is associated with contacts.

## Run locally

1. Run `npm install`.
2. Copy `.env.example` to `.env` and set `HUBSPOT_PRIVATE_APP_TOKEN` to the private app token from the **test account**. Keep `.env` local. Never put the token in GitHub.
3. Run `node index.js` and open `http://localhost:3000`.

The private app has read and write scopes for `crm.schemas.custom`, `crm.objects.custom`, and `crm.objects.contacts`.

## Application flow

- `GET /` fetches Integration Project records through the HubSpot CRM API and renders `views/homepage.pug` as a table with all three custom properties.
- `GET /update-cobj` renders `views/updates.pug`, which contains a form for those properties.
- `POST /update-cobj` creates a CRM record through the API and redirects to `/`.

The implementation was created with Codex assistance at Edson Carvalho's direction. No private app token is stored in this repository.
