# Assignment 5 – Server-Side Performance Testing

## Tools
- **k6** – install via https://k6.io/docs/get-started/installation/

## Commands
```bash
k6 run load_test.js
k6 run spike_test.js
```

## Web Application Under Test
**demoblaze.com** : demo e-commerce store.

Feature tested: homepage and product view.

- `GET https://www.demoblaze.com/`
- `POST https://api.demoblaze.com/view`

