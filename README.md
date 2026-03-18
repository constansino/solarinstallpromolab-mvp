# Solar Proposal Console

`solarinstallpromolab-mvp` has been reworked from a generic promo generator into a more practical solar sales console.

It now produces:

- homeowner-fit and bill-pressure framing
- estimated system narrative and battery upsell logic
- setter / closer / SMS / email follow-up assets
- proposal option stack for core solar, solar + battery, and roof + solar
- 3 campaign angles with video hooks and storyboards
- a hero media concept via the `wuju.de5.net` image gateway

## Endpoints

- `GET /` solar console UI
- `POST /api/console` full solar workspace JSON
- `POST /api/promo-pack` compatibility response for the old shape

## Models / gateway

- `grok-imagine-1.0`
- `grok-imagine-1.0-edit`
