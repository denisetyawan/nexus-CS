# Nexus client-side feature map

## Page inventory

| Product area | Page / surface | Status | Client-side behavior |
| --- | --- | --- | --- |
| Operations overview | Overview | Complete | KPI cards, activity range, handoff queue, pipeline preview, links to detailed views |
| Customer support | Unified Inbox | Complete | Search, status filters, conversation history, AI suggested reply, send message, attachment selection, AI/human handoff, customer context |
| CRM | Contacts | Complete | Search, status filters, contact detail modal, open conversation, schedule follow-up, create contact/lead |
| Lead qualification | Sales Pipeline | Complete | Four-stage Kanban, draggable cards, opportunity details, move forward/back, create opportunity |
| Reporting | Analytics | Complete | Period switcher, response performance, channel mix, lead and AI-efficiency metrics |
| Follow-up operations | Follow-ups | Added | Due reminders, completion state, scheduling, direct jump to a conversation, AI priority signal |
| AI configuration | Naya AI Workspace | Added | Pause/resume, tone, handoff threshold, automation toggles, knowledge sources, handoff rules |
| Workspace activity | Notifications drawer | Added | Notification feed and mark-all-as-read state |
| Workspace admin | Profile & settings modal | Added | Editable display name, workspace name, and timezone |

## Brief-to-feature coverage

| Original requirement | Coverage |
| --- | --- |
| AI customer support assistant | Inbox AI replies + dedicated Naya configuration page |
| Automatic lead qualification | Lead scores, qualification toggle, pipeline stages |
| CRM contact management | Searchable/filterable contact table and detail profiles |
| Human handoff | Toggle conversations between Naya and a human owner |
| Conversation history | Per-customer message threads |
| Follow-up reminder | Dedicated reminders page and scheduling flow |
| Lead status dashboard | Overview funnel and interactive Kanban pipeline |
| Response performance tracking | Overview activity chart and analytics page |

## Phase 1 boundary

All flows currently use in-memory mock data. They are interactive for prototype/demo purposes, but refresh will reset the state. Persistence, authentication, real CRM records, WhatsApp/webhook integration, file uploads, and live AI responses belong to server-side phase 2.
