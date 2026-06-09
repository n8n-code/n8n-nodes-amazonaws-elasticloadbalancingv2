# @n8n-dev/n8n-nodes-amazonaws-elasticloadbalancingv2

![amazonaws-elasticloadbalancingv2 Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-elasticloadbalancingv2.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-elasticloadbalancingv2)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-elasticloadbalancingv2 API integrations by hand.**

Every time you connect n8n to amazonaws-elasticloadbalancingv2, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-elasticloadbalancingv2 took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-elasticloadbalancingv2
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-elasticloadbalancingv2`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-elasticloadbalancingv2 API** → paste your API key
3. Drag the **amazonaws-elasticloadbalancingv2** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (68 operations)</summary>

- Get Add Listener Certificates
- Post Add Listener Certificates
- Get Add Tags
- Post Add Tags
- Get Create Listener
- Post Create Listener
- Get Create Load Balancer
- Post Create Load Balancer
- Get Create Rule
- Post Create Rule
- Get Create Target Group
- Post Create Target Group
- Get Delete Listener
- Post Delete Listener
- Get Delete Load Balancer
- Post Delete Load Balancer
- Get Delete Rule
- Post Delete Rule
- Get Delete Target Group
- Post Delete Target Group
- Get Deregister Targets
- Post Deregister Targets
- Get Describe Account Limits
- Post Describe Account Limits
- Get Describe Listener Certificates
- Post Describe Listener Certificates
- Get Describe Listeners
- Post Describe Listeners
- Get Describe Load Balancer Attributes
- Post Describe Load Balancer Attributes
- Get Describe Load Balancers
- Post Describe Load Balancers
- Get Describe Rules
- Post Describe Rules
- Get Describe SSL Policies
- Post Describe SSL Policies
- Get Describe Tags
- Post Describe Tags
- Get Describe Target Group Attributes
- Post Describe Target Group Attributes
- Get Describe Target Groups
- Post Describe Target Groups
- Get Describe Target Health
- Post Describe Target Health
- Get Modify Listener
- Post Modify Listener
- Get Modify Load Balancer Attributes
- Post Modify Load Balancer Attributes
- Get Modify Rule
- Post Modify Rule
- Get Modify Target Group
- Post Modify Target Group
- Get Modify Target Group Attributes
- Post Modify Target Group Attributes
- Get Register Targets
- Post Register Targets
- Get Remove Listener Certificates
- Post Remove Listener Certificates
- Get Remove Tags
- Post Remove Tags
- Get Set Ip Address Type
- Post Set Ip Address Type
- Get Set Rule Priorities
- Post Set Rule Priorities
- Get Set Security Groups
- Post Set Security Groups
- Get Set Subnets
- Post Set Subnets

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-elasticloadbalancingv2 docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-elasticloadbalancingv2 OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-elasticloadbalancingv2** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-elasticloadbalancingv2 API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
