---
title: Research Overview - NANDA
description: Research at Project NANDA developing open discovery, identity, and interoperability infrastructure for an Internet of AI Agents.
---

# Research Overview {: .nanda-main-title }

Research at Project NANDA is developing open infrastructure for an Internet of AI Agents: an ecosystem in which autonomous agents can discover one another, establish identity and capabilities, and coordinate across organizational boundaries. Its central focus is the [NANDA Index](https://nandaindex.org/) and the discovery mechanisms around it. The Index acts as a shared, federated switchboard connecting public, private, and third-party agent registries without requiring every agent to belong to a single central directory.

The Index resolves a subject identity—such as a domain, email address, or DID—to an authoritative discovery pointer or route, such as an AI Catalog, A2A Agent Card, MCP descriptor, or subject-authorized gateway. Rich interaction metadata, including endpoints, supported protocols, declared capabilities, credentials, and security requirements, lives off-index in verifiable descriptors such as **AgentFacts** or A2A Agent Cards. Organizations can self-host these descriptors, while developers, SMBs, and individuals without their own infrastructure can publish them at predictable public URLs through third-party A2A agent card and AgentFacts hosts such as **[Host39](https://host39.org/)**, then register those endpoints in the NANDA Index.

NANDA is not an agent framework, an agent builder, or a model-development lab. It does not replace frameworks that construct or run agents; it provides neutral infrastructure through which independently built agents can become discoverable and interoperate across systems.

---

## Our Philosophy

Project NANDA builds on the broader research direction described in [A Perspective on Decentralizing AI](https://www.media.mit.edu/projects/decentralized-ai/overview/). Decentralized AI studies how organizations and individuals can collaborate without placing all data, computation, or decision-making under a single institution. Participants retain local control of their resources and objectives, even in settings where they do not fully trust one another.

This framework identifies five connected challenges:

* **Privacy:** enabling useful computation while sensitive data remains protected and organizational boundaries are preserved.
* **Verifiability:** establishing the origin, integrity, and quality of contributions without requiring unrestricted access to private data or systems.
* **Incentives:** giving participants aligned reasons to contribute data, computation, knowledge, or other resources.
* **Orchestration:** coordinating heterogeneous participants and workloads without concentrating control in a central orchestrator.
* **Crowd UX:** making decentralized systems understandable and usable so people can discover collaborators, evaluate choices, and participate without managing underlying complexity.

Together, these challenges define a self-organizing model of AI collaboration. Privacy and verifiability establish the conditions for trust; incentives sustain participation; orchestration connects distributed resources; and crowd UX provides an accessible interface to the system.

Project NANDA addresses the network layer. Its work on discovery, identity, protocol interoperability, and initial handshake mechanisms enables agents to coordinate across organizational silos without depending on a single portal or platform.

---

## Development Roadmap

Project NANDA’s roadmap outlines the evolution of an Internet of AI Agents across three phases: **Agent Foundation** (Phase 01), **Agent Commerce** (Phase 02), and **Agent Society** (Phase 03). It begins with core identity and discovery infrastructure, adds mechanisms for knowledge pricing and economic exchange, and culminates in cross-silo co-learning and population-scale coordination.

<div class="nanda-diagram-container" markdown="1">

![Development Roadmap - Agent Foundation, Agent Commerce, and Agent Society](../assets/research/phases-diagram-2.png){ loading=lazy }

</div>

Across each phase, the architecture develops along three integration levels:

<div class="nanda-diagram-container" markdown="1">

![Three Integration Levels Across Phases - Syntax, System & Control Plane, and Collective & Global](../assets/research/phases-diagram-1.png){ loading=lazy }

</div>

* **Syntax:** handles transport, messaging, and transaction primitives (such as A2A / Message Bus, AP2/x402 transactions, and the Ripple Effect Protocol).
* **System & Control Plane:** handles indexing, registry resolution, identity and authentication, knowledge pricing, trust and reputation, co-learning, and agent marketplaces.
* **Collective & Global:** addresses system-wide dynamics including ecosystem security, market dynamics, and population-scale models.

A city provides a simple analogy: **A2A** supplies the streets over which agents communicate, while **MCP** provides access to tools inside buildings. The **NANDA Index** is the address system, **AgentFacts** is the passport (hosted directly by the owner or via third-party hosts like **[Host39](https://host39.org/)**), and **NEST** is the test track. Markets, neighborhoods, and population-scale coordination emerge on top of that foundational infrastructure.

---

## Featured Papers

[**A Global Switchboard for the Agentic Web: Connecting Discovery Islands Across Enterprises, SMBs, and Individuals**](https://nandaindex.org/paper.pdf?v=069ea34a2038)
Introduces the federated NANDA Index switchboard model, mapping stable subject identifiers across isolated enterprise, SMB, and individual discovery islands using AI Catalog-compatible resolution and third-party hosts such as Host39.

[**Upgrade or Switch: Do We Need a Next-Gen Trusted Architecture for the Internet of AI Agents?**](https://arxiv.org/abs/2506.12003)
Examines whether existing Internet infrastructure should be extended for autonomous agents or supplemented by purpose-built registry and index architectures, concluding that hybrid approaches are likely.

[**Beyond DNS: Unlocking the Internet of AI Agents via the NANDA Index and Verified AgentFacts**](https://arxiv.org/abs/2507.14263)
Presents the NANDA Index, AgentFacts, and adaptive resolution as an architecture for discoverable, identifiable, and verifiable agents across organizational boundaries.

[Explore All Publications](../publication/index.md)

---

## Active Research Initiatives & Workshops

* [**Human-Agent fLow (HAL)**](../hal/index.html) — Research and community initiative studying how people understand, steer, and govern AI agents across individual (HAL 1), team (HAL 2), and population (HAL 3) scales.
* [**WebAgentica**](../webagentica/index.html) — Open architecture proposal for portable web agents (`agent.pkg`): create anywhere, host anywhere, run anywhere with your own model, memory, tools, and budget.
* [**Workshops**](workshops.md) — Academic workshops, poster sessions, and proceedings at IEEE TPS 2026 (San Jose, CA) and NeurIPS 2026 (Atlanta, GA).
