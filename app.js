const conversations = [
  { id: 1, name: "Sarah Wijaya", initials: "SW", company: "Kopi Nusa", channel: "WA", time: "2m", unread: 2, status: "Handed off", preview: "Can your system support 12 outlets?", email: "sarah@kopinusa.id", phone: "+62 812 7740 1189", score: 86, owner: "Adrian", tags: ["Multi-location", "High intent"], messages: [["customer", "Hi, we are looking for a way to handle customer questions across our 12 outlets."], ["agent", "Hi Sarah! Yes, Nexus can centralize conversations from every outlet while keeping each location’s context separate."], ["customer", "That sounds promising. Can it route certain questions to each outlet manager?"], ["agent", "Absolutely. I’ve flagged this for our solutions team so they can map the ideal routing flow with you."]] },
  { id: 2, name: "Rizky Pratama", initials: "RP", company: "Ruang Legal", channel: "WA", time: "8m", unread: 1, status: "Handed off", preview: "I need a pricing breakdown for 5 agents.", email: "rizky@ruanglegal.com", phone: "+62 811 9021 881", score: 78, owner: "Maya", tags: ["Pricing", "SMB"], messages: [["customer", "Could you share a pricing breakdown for five human agents?"], ["agent", "Of course. Pricing depends on conversation volume and the automation workflows you need."], ["customer", "We handle around 3,000 conversations monthly."]] },
  { id: 3, name: "Maya Chen", initials: "MC", company: "Serene Skin", channel: "WEB", time: "14m", unread: 0, status: "AI handling", preview: "Thanks, that answers my question!", email: "maya@sereneskin.co", phone: "+65 8212 4401", score: 64, owner: "Naya AI", tags: ["Product inquiry"], messages: [["customer", "Does the inbox work with web chat?"], ["agent", "Yes. Web chat, WhatsApp, and form inquiries can all appear in one unified inbox."], ["customer", "Thanks, that answers my question!"]] },
  { id: 4, name: "Dimas Alvaro", initials: "DA", company: "Urban Supply", channel: "FORM", time: "26m", unread: 0, status: "Qualified", preview: "We want to automate reseller onboarding.", email: "dimas@urbansupply.id", phone: "+62 813 6621 2290", score: 91, owner: "Adrian", tags: ["Enterprise", "High intent"], messages: [["customer", "We want to automate reseller onboarding and qualification."], ["agent", "That is a strong fit. Roughly how many reseller applications do you receive each month?"], ["customer", "Between 400 and 600."]] },
  { id: 5, name: "Nadia Putri", initials: "NP", company: "Dapur Kita", channel: "WA", time: "41m", unread: 0, status: "AI handling", preview: "Can I connect two WhatsApp numbers?", email: "nadia@dapurkita.id", phone: "+62 822 1200 7723", score: 55, owner: "Naya AI", tags: ["Integration"], messages: [["customer", "Can I connect two WhatsApp numbers?"], ["agent", "Yes. Multiple numbers can be connected and routed to separate teams or locations."]] }
];

const deals = [
  { id: 1, stage: "New inquiry", name: "Dapur Kita", contact: "Nadia Putri", value: "Rp 18M", owner: "NP", age: "2 hours" },
  { id: 2, stage: "New inquiry", name: "Atelier Home", contact: "Kevin Tan", value: "Rp 32M", owner: "KT", age: "5 hours" },
  { id: 3, stage: "Qualified", name: "Kopi Nusa", contact: "Sarah Wijaya", value: "Rp 84M", owner: "AD", age: "1 day" },
  { id: 4, stage: "Qualified", name: "Ruang Legal", contact: "Rizky Pratama", value: "Rp 42M", owner: "MY", age: "2 days" },
  { id: 5, stage: "Sales ready", name: "Urban Supply", contact: "Dimas Alvaro", value: "Rp 126M", owner: "AD", age: "3 days" },
  { id: 6, stage: "Sales ready", name: "Serene Skin", contact: "Maya Chen", value: "Rp 68M", owner: "MY", age: "4 days" },
  { id: 7, stage: "Converted", name: "Bloom Dental", contact: "Ayu Lestari", value: "Rp 56M", owner: "AD", age: "8 days" }
];

const contacts = [
  ["Sarah Wijaya", "sarah@kopinusa.id", "Kopi Nusa", "Qualified", "2 min ago", "Adrian", "SW"],
  ["Rizky Pratama", "rizky@ruanglegal.com", "Ruang Legal", "New lead", "8 min ago", "Maya", "RP"],
  ["Maya Chen", "maya@sereneskin.co", "Serene Skin", "Customer", "14 min ago", "Naya AI", "MC"],
  ["Dimas Alvaro", "dimas@urbansupply.id", "Urban Supply", "Qualified", "26 min ago", "Adrian", "DA"],
  ["Nadia Putri", "nadia@dapurkita.id", "Dapur Kita", "New lead", "41 min ago", "Naya AI", "NP"],
  ["Ayu Lestari", "ayu@bloomdental.id", "Bloom Dental", "Customer", "Yesterday", "Adrian", "AL"]
];

let reminders = [
  { id: 1, name: "Sarah Wijaya", company: "Kopi Nusa", note: "Send tailored multi-outlet proposal", time: "10:30", owner: "Adrian", done: false },
  { id: 2, name: "Rizky Pratama", company: "Ruang Legal", note: "Share 5-agent pricing breakdown", time: "13:00", owner: "Maya", done: false },
  { id: 3, name: "Dimas Alvaro", company: "Urban Supply", note: "Confirm technical discovery call", time: "15:30", owner: "Adrian", done: false }
];

let activeConversation = conversations[0];
let inboxFilter = "All";
let contactFilter = "All";
let agentPaused = false;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function icon(id) { return `<svg><use href="#${id}"/></svg>`; }
function showToast(message) {
  $("#toast span").textContent = message;
  $("#toast").classList.add("show");
  setTimeout(() => $("#toast").classList.remove("show"), 2200);
}

function switchView(view) {
  $$(".view").forEach((item) => item.classList.remove("active"));
  $$(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === view));
  $(`#${view}View`)?.classList.add("active");
  $("#sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderActivity(period = "7") {
  const weekly = [[64, 18], [82, 24], [76, 21], [98, 27], [112, 31], [95, 22], [128, 29]];
  const monthly = [[52, 16], [73, 20], [68, 18], [90, 25], [101, 29], [116, 31], [132, 28]];
  const days = period === "7" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["W1", "W2", "W3", "W4", "W5", "W6", "Now"];
  const data = period === "7" ? weekly : monthly;
  $("#activityChart").innerHTML = data.map((item, index) => `<div class="bar-group"><i class="ai-bar" style="height:${item[0] / 1.35}px"></i><i class="human-bar" style="height:${item[1] * 1.7}px"></i><span>${days[index]}</span></div>`).join("");
}

function renderHandoffs() {
  $("#handoffList").innerHTML = conversations.filter((item) => item.status === "Handed off").slice(0, 3).map((item) => `<div class="preview-item" data-conversation="${item.id}"><span class="avatar">${item.initials}</span><div><div class="preview-name">${item.name} · ${item.company}</div><div class="preview-msg">${item.preview}</div></div><div class="preview-time">${item.time}<b>${item.unread ? "Needs reply" : "Review"}</b></div></div>`).join("");
  $$('[data-conversation]').forEach((item) => item.addEventListener("click", () => { switchView("inbox"); selectConversation(+item.dataset.conversation); }));
}

function getFilteredConversations(query = "") {
  return conversations.filter((item) => (inboxFilter === "All" || item.status === inboxFilter) && `${item.name}${item.company}${item.preview}`.toLowerCase().includes(query.toLowerCase()));
}

function renderConversationList(query = "") {
  const list = getFilteredConversations(query);
  $("#conversationList").innerHTML = list.length ? list.map((item) => `<div class="conversation-item ${item.id === activeConversation.id ? "active" : ""}" data-id="${item.id}"><div><span class="avatar">${item.initials}</span><i class="channel-badge">${item.channel === "WA" ? "W" : "•"}</i></div><div class="conversation-main"><strong>${item.name}</strong><p>${item.preview}</p></div><div class="conversation-meta">${item.time}${item.unread ? `<b>${item.unread}</b>` : ""}</div></div>`).join("") : '<div class="empty-state">No conversations match this filter.</div>';
  $$(".conversation-item").forEach((item) => item.addEventListener("click", () => selectConversation(+item.dataset.id)));
}

function selectConversation(id) {
  activeConversation = conversations.find((item) => item.id === id) || conversations[0];
  activeConversation.unread = 0;
  renderConversationList($("#conversationSearch").value);
  renderChat();
  $(".inbox-layout").classList.add("chat-open");
}

function renderChat() {
  const customer = activeConversation;
  $("#chatHeader").innerHTML = `<button class="chat-back" id="chatBackBtn" aria-label="Back to conversations">←</button><span class="avatar">${customer.initials}</span><div><h3>${customer.name}</h3><p>${customer.company} · ${customer.channel === "WA" ? "WhatsApp" : customer.channel} · Active now</p></div><button class="status-badge" id="handoffBtn">${customer.status}</button>`;
  $("#messageThread").innerHTML = customer.messages.map((message, index) => `<div class="message ${message[0]}"><div class="message-label">${message[0] === "agent" ? "Naya · AI assistant" : customer.name}</div><div class="bubble">${message[1]}</div><div class="bubble-time">${message[0] === "agent" ? "Delivered · " : ""}10:${22 + index * 3}</div></div>`).join("") + `<div class="system-message">${customer.status === "Handed off" ? `Naya handed this conversation to ${customer.owner}` : "Naya is currently handling this conversation"}</div>`;
  $("#customerPanel").innerHTML = `<div class="customer-profile"><span class="avatar">${customer.initials}</span><h3>${customer.name}</h3><p>${customer.company}</p></div><div class="lead-score"><span>AI lead score</span><b>${customer.score}/100</b><i><em style="width:${customer.score}%"></em></i></div><div class="detail-block"><p>Contact details</p><div class="detail-row"><span>Email</span><b>${customer.email}</b></div><div class="detail-row"><span>Phone</span><b>${customer.phone}</b></div><div class="detail-row"><span>Owner</span><b>${customer.owner}</b></div></div><div class="detail-block"><p>Customer signals</p>${customer.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div><div class="detail-block"><p>Conversation summary</p><div class="detail-row"><span>Intent</span><b>Product evaluation</b></div><div class="detail-row"><span>Sentiment</span><b>Positive</b></div><div class="detail-row"><span>First seen</span><b>Jun 19, 2026</b></div></div><button class="secondary-btn full" id="scheduleFromChatBtn">Schedule follow-up</button>`;
  $("#messageThread").scrollTop = $("#messageThread").scrollHeight;
  $("#chatBackBtn").addEventListener("click", () => $(".inbox-layout").classList.remove("chat-open"));
  $("#handoffBtn").addEventListener("click", toggleHandoff);
  $("#scheduleFromChatBtn").addEventListener("click", () => openReminderModal(customer.name));
}

function toggleHandoff() {
  const isHandoff = activeConversation.status === "Handed off";
  activeConversation.status = isHandoff ? "AI handling" : "Handed off";
  activeConversation.owner = isHandoff ? "Naya AI" : "Adrian";
  renderChat(); renderConversationList($("#conversationSearch").value); renderHandoffs();
  showToast(isHandoff ? "Conversation returned to Naya" : "Conversation assigned to Adrian");
}

function sendMessage() {
  const input = $("#messageInput");
  const text = input.value.trim();
  if (!text) return showToast("Write a message first");
  activeConversation.messages.push(["agent", text]);
  activeConversation.preview = text;
  input.value = "";
  $("#attachmentPill").innerHTML = "";
  renderChat(); renderConversationList($("#conversationSearch").value);
  showToast("Message sent");
}

function renderKanban() {
  const stages = ["New inquiry", "Qualified", "Sales ready", "Converted"];
  $("#kanbanBoard").innerHTML = stages.map((stage) => `<section class="kanban-column" data-stage="${stage}"><div class="kanban-head"><span>${stage}</span><b>${deals.filter((deal) => deal.stage === stage).length}</b></div>${deals.filter((deal) => deal.stage === stage).map((deal) => `<article class="deal-card" draggable="true" data-deal-id="${deal.id}"><h4>${deal.name}</h4><p>${deal.contact}</p><strong>${deal.value}</strong><div class="deal-foot"><span>${deal.age} in stage</span><span class="avatar">${deal.owner}</span></div></article>`).join("")}</section>`).join("");
  $$(".deal-card").forEach((card) => {
    card.addEventListener("click", () => openDealDetail(+card.dataset.dealId));
    card.addEventListener("dragstart", (event) => event.dataTransfer.setData("text/plain", card.dataset.dealId));
  });
  $$(".kanban-column").forEach((column) => {
    column.addEventListener("dragover", (event) => event.preventDefault());
    column.addEventListener("drop", (event) => { event.preventDefault(); const deal = deals.find((item) => item.id === +event.dataTransfer.getData("text/plain")); if (deal) { deal.stage = column.dataset.stage; deal.age = "Just now"; renderKanban(); showToast(`Moved to ${deal.stage}`); } });
  });
}

function openDealDetail(id) {
  const deal = deals.find((item) => item.id === id);
  const stages = ["New inquiry", "Qualified", "Sales ready", "Converted"];
  const index = stages.indexOf(deal.stage);
  $("#detailModalBody").innerHTML = `<p class="eyebrow">OPPORTUNITY DETAILS</p><div class="detail-hero"><span class="avatar">${deal.owner}</span><div><h2>${deal.name}</h2><p>${deal.contact}</p></div></div><div class="detail-grid"><span><small>Current stage</small><b>${deal.stage}</b></span><span><small>Estimated value</small><b>${deal.value}</b></span><span><small>Owner</small><b>${deal.owner}</b></span><span><small>Time in stage</small><b>${deal.age}</b></span></div><div class="detail-actions">${index > 0 ? '<button class="secondary-btn" id="moveBackBtn">← Previous stage</button>' : ""}${index < stages.length - 1 ? '<button class="primary-btn" id="moveNextBtn">Move to next stage →</button>' : '<button class="secondary-btn" id="reopenDealBtn">Reopen opportunity</button>'}</div>`;
  openBackdrop("detailModal");
  $("#moveBackBtn")?.addEventListener("click", () => moveDeal(deal, stages[index - 1]));
  $("#moveNextBtn")?.addEventListener("click", () => moveDeal(deal, stages[index + 1]));
  $("#reopenDealBtn")?.addEventListener("click", () => moveDeal(deal, "Qualified"));
}

function moveDeal(deal, stage) {
  deal.stage = stage; deal.age = "Just now"; renderKanban(); closeBackdrop("detailModal"); showToast(`Opportunity moved to ${stage}`);
}

function renderContacts(query = "") {
  const rows = contacts.filter((contact) => (contactFilter === "All" || contact[3] === contactFilter) && contact.join(" ").toLowerCase().includes(query.toLowerCase()));
  $("#contactsTable").innerHTML = rows.length ? rows.map((contact) => `<tr class="contact-row" data-email="${contact[1]}"><td><div class="contact-cell"><span class="avatar">${contact[6]}</span><span><strong>${contact[0]}</strong><small>${contact[1]}</small></span></div></td><td>${contact[2]}</td><td><span class="status ${contact[3] === "Qualified" ? "qualified" : contact[3] === "Customer" ? "customer" : "new"}">${contact[3]}</span></td><td>${contact[4]}</td><td>${contact[5]}</td></tr>`).join("") : '<tr><td colspan="5"><div class="empty-state">No contacts match this filter.</div></td></tr>';
  $$(".contact-row").forEach((row) => row.addEventListener("click", () => openContactDetail(row.dataset.email)));
}

function openContactDetail(email) {
  const contact = contacts.find((item) => item[1] === email);
  const conversation = conversations.find((item) => item.email === email);
  $("#detailModalBody").innerHTML = `<p class="eyebrow">CONTACT PROFILE</p><div class="detail-hero"><span class="avatar">${contact[6]}</span><div><h2>${contact[0]}</h2><p>${contact[2]} · ${contact[3]}</p></div></div><div class="detail-grid"><span><small>Email</small><b>${contact[1]}</b></span><span><small>Owner</small><b>${contact[5]}</b></span><span><small>Last activity</small><b>${contact[4]}</b></span><span><small>Lead status</small><b>${contact[3]}</b></span></div><div class="detail-actions">${conversation ? '<button class="primary-btn" id="openContactConversation">Open conversation</button>' : ""}<button class="secondary-btn" id="contactReminderBtn">Schedule follow-up</button></div>`;
  openBackdrop("detailModal");
  $("#openContactConversation")?.addEventListener("click", () => { closeBackdrop("detailModal"); switchView("inbox"); selectConversation(conversation.id); });
  $("#contactReminderBtn").addEventListener("click", () => { closeBackdrop("detailModal"); openReminderModal(contact[0]); });
}

function renderReminders() {
  const due = reminders.filter((item) => !item.done).length;
  $("#dueCount").textContent = `${due} due`;
  $("#followupBadge").textContent = due;
  $("#followupBadge").style.display = due ? "inline" : "none";
  $("#reminderList").innerHTML = reminders.length ? reminders.map((item) => `<article class="reminder-item ${item.done ? "done" : ""}"><button class="reminder-check" data-reminder="${item.id}" aria-label="${item.done ? "Mark incomplete" : "Complete reminder"}">${icon("i-check")}</button><div class="reminder-copy"><b>${item.note}</b><small>${item.name} · ${item.company} · Owner: ${item.owner}</small></div><div class="reminder-time"><strong>${item.time}</strong><span>Today</span><button data-open-reminder="${item.id}">Open contact</button></div></article>`).join("") : '<div class="empty-state">No follow-ups scheduled.</div>';
  $$("[data-reminder]").forEach((button) => button.addEventListener("click", () => { const reminder = reminders.find((item) => item.id === +button.dataset.reminder); reminder.done = !reminder.done; renderReminders(); $("#completedReminderCount").textContent = 12 + reminders.filter((item) => item.done).length; showToast(reminder.done ? "Follow-up completed" : "Follow-up reopened"); }));
  $$("[data-open-reminder]").forEach((button) => button.addEventListener("click", () => { const reminder = reminders.find((item) => item.id === +button.dataset.openReminder); const conversation = conversations.find((item) => item.name === reminder.name); switchView("inbox"); if (conversation) selectConversation(conversation.id); }));
}

function renderAnalytics(period) {
  const data = period === "quarter" ? [["Total conversations", "5,286", "↗ 22.8% vs previous quarter"], ["Customer satisfaction", "4.7<span>/5</span>", "From 1,892 customer ratings"], ["Qualified lead rate", "31.9%", "↗ 5.6% vs previous quarter"], ["Hours saved by AI", "472h", "Equivalent to 59 work days"]] : [["Total conversations", "1,842", "↗ 18.4% vs previous period"], ["Customer satisfaction", "4.8<span>/5</span>", "From 624 customer ratings"], ["Qualified lead rate", "33.7%", "↗ 4.2% vs previous period"], ["Hours saved by AI", "164h", "Equivalent to 20.5 work days"]];
  $("#analyticsMetrics").innerHTML = data.map((item, index) => `<article class="metric-card"><p>${item[0]}</p><h2>${item[1]}</h2><small class="${index === 0 || index === 2 ? "positive" : ""}">${item[2]}</small></article>`).join("");
  showToast(period === "quarter" ? "Showing last quarter" : "Showing last 30 days");
}

function openBackdrop(id) { $(`#${id}`).classList.add("open"); }
function closeBackdrop(id) { $(`#${id}`).classList.remove("open"); }
function openLeadModal() { openBackdrop("modalBackdrop"); setTimeout(() => $("#leadForm input").focus(), 50); }
function openReminderModal(name = "") {
  openBackdrop("reminderModal");
  if (name) { const option = $$("#reminderForm select option").find((item) => item.textContent.startsWith(name)); if (option) $("#reminderForm select").value = option.value; }
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  $("#reminderForm [name=date]").value = tomorrow;
}

function addInlineSource() {
  if ($(".source-form")) return;
  $("#knowledgeList").insertAdjacentHTML("afterbegin", '<div class="source-form"><input placeholder="Knowledge source name"/><button>Add</button></div>');
  $(".source-form input").focus();
  $(".source-form button").addEventListener("click", () => { const value = $(".source-form input").value.trim(); if (!value) return showToast("Enter a source name"); $(".source-form").remove(); $("#knowledgeList").insertAdjacentHTML("afterbegin", `<div class="knowledge-row"><span class="metric-icon green">${icon("i-book")}</span><div><b>${value}</b><small>New source · Syncing now</small></div><em>Syncing</em><button class="sourceMenu">•••</button></div>`); bindSourceMenus(); showToast("Knowledge source added"); });
}

function addInlineRule() {
  if ($(".rule-form")) return;
  $("#handoffRules").insertAdjacentHTML("afterbegin", '<div class="rule-form"><input placeholder="e.g. Customer asks for a human"/><button>Add</button></div>');
  $(".rule-form input").focus();
  $(".rule-form button").addEventListener("click", () => { const value = $(".rule-form input").value.trim(); if (!value) return showToast("Enter a rule"); $(".rule-form").remove(); $("#handoffRules").insertAdjacentHTML("afterbegin", `<div class="rule-row"><span><i></i><b>${value}</b></span><em>→ Adrian D.</em></div>`); showToast("Handoff rule added"); });
}

function bindSourceMenus() { $$(".sourceMenu").forEach((button) => button.onclick = () => showToast("Knowledge source synced")); }

// Navigation and top-level actions
$$(".nav-item").forEach((button) => button.addEventListener("click", () => switchView(button.dataset.view)));
$$("[data-go]").forEach((button) => button.addEventListener("click", () => switchView(button.dataset.go)));
$("#menuBtn").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
$("#agentCard").addEventListener("click", () => switchView("agent"));
$("#profileBtn").addEventListener("click", () => openBackdrop("settingsModal"));
$("#notificationBtn").addEventListener("click", () => $("#notificationDrawer").classList.add("open"));
$$("[data-close-drawer]").forEach((button) => button.addEventListener("click", () => $("#notificationDrawer").classList.remove("open")));
$("#markReadBtn").addEventListener("click", () => { $$("#notificationList .unread").forEach((item) => item.classList.remove("unread")); $("#notificationDot").style.display = "none"; showToast("All notifications marked as read"); });

// Dashboard, inbox and composer
$("#activityRange").addEventListener("change", (event) => { renderActivity(event.target.value); showToast(`Activity range updated`); });
$("#conversationSearch").addEventListener("input", (event) => renderConversationList(event.target.value));
$$("#inboxFilters button").forEach((button) => button.addEventListener("click", () => { $$("#inboxFilters button").forEach((item) => item.classList.remove("active")); button.classList.add("active"); inboxFilter = button.dataset.filter; renderConversationList($("#conversationSearch").value); }));
$("#useSuggestion").addEventListener("click", () => { $("#messageInput").value = `Thanks for sharing that, ${activeConversation.name.split(" ")[0]}. I can arrange a short walkthrough tailored to ${activeConversation.company}. Would tomorrow afternoon work for you?`; $("#messageInput").focus(); });
$("#sendBtn").addEventListener("click", sendMessage);
$("#messageInput").addEventListener("keydown", (event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(); } });
$("#attachBtn").addEventListener("click", () => $("#attachmentInput").click());
$("#attachmentInput").addEventListener("change", (event) => { const file = event.target.files[0]; if (!file) return; $("#attachmentPill").innerHTML = `<span class="attachment-pill">${file.name}<button id="removeAttachment">×</button></span>`; $("#removeAttachment").addEventListener("click", () => { event.target.value = ""; $("#attachmentPill").innerHTML = ""; }); });

// Contacts, pipeline and modals
$("#contactSearch").addEventListener("input", (event) => renderContacts(event.target.value));
$("#contactFilterBtn").addEventListener("click", () => { const filters = ["All", "Qualified", "Customer", "New lead"]; contactFilter = filters[(filters.indexOf(contactFilter) + 1) % filters.length]; $("#contactFilterBtn").textContent = `Filter: ${contactFilter}`; renderContacts($("#contactSearch").value); });
$("#addDealBtn").addEventListener("click", openLeadModal);
$("#newLeadBtn").addEventListener("click", () => { openBackdrop("newLeadModal"); setTimeout(() => $("#newLeadForm input").focus(), 50); });
$("#addContactBtn").addEventListener("click", () => { openBackdrop("contactModal"); setTimeout(() => $("#contactForm input").focus(), 50); });
$("#modalClose").addEventListener("click", () => closeBackdrop("modalBackdrop"));
$("#leadForm").addEventListener("submit", (event) => { event.preventDefault(); const form = new FormData(event.target); const name = form.get("name"); const company = form.get("company"); deals.unshift({ id: Date.now(), stage: form.get("stage"), name: company, contact: name, value: form.get("value") || "Rp 0", owner: "AD", age: "Just now" }); contacts.unshift([name, `${name.toLowerCase().replaceAll(" ", ".")}@example.com`, company, "New lead", "Just now", "Adrian", name.split(" ").map((part) => part[0]).join("").slice(0, 2)]); renderKanban(); renderContacts(); closeBackdrop("modalBackdrop"); event.target.reset(); showToast("Opportunity created"); });
$("#contactModalClose").addEventListener("click", () => closeBackdrop("contactModal"));
$("#contactForm").addEventListener("submit", (event) => { event.preventDefault(); const form = new FormData(event.target); const name = form.get("name"); contacts.unshift([name, form.get("email"), form.get("company"), form.get("status"), "Just now", form.get("owner"), name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()]); renderContacts(); closeBackdrop("contactModal"); event.target.reset(); showToast("Contact created"); });
$("#newLeadModalClose").addEventListener("click", () => closeBackdrop("newLeadModal"));
$("#newLeadForm").addEventListener("submit", (event) => { event.preventDefault(); const form = new FormData(event.target); const name = form.get("name"); const initials = name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase(); contacts.unshift([name, form.get("email"), form.get("company"), "New lead", "Just now", "Naya AI", initials]); conversations.unshift({ id: Date.now(), name, initials, company: form.get("company"), channel: form.get("source") === "WhatsApp" ? "WA" : "FORM", time: "Now", unread: 0, status: "AI handling", preview: `${form.get("priority")} lead · Interested in ${form.get("interest")}`, email: form.get("email"), phone: form.get("phone") || "Not provided", score: form.get("priority") === "Hot" ? 82 : form.get("priority") === "Warm" ? 61 : 35, owner: "Naya AI", tags: [form.get("priority"), form.get("interest")], messages: [["agent", `Lead captured from ${form.get("source")}. Naya is ready to begin qualification.`]] }); renderContacts(); renderConversationList(); closeBackdrop("newLeadModal"); event.target.reset(); showToast("Lead created and queued for qualification"); });
$$("[data-close-detail]").forEach((button) => button.addEventListener("click", () => closeBackdrop("detailModal")));

// Follow-ups
$("#addReminderBtn").addEventListener("click", () => openReminderModal());
$("#openSarahBtn").addEventListener("click", () => { switchView("inbox"); selectConversation(1); });
$$("[data-close-reminder]").forEach((button) => button.addEventListener("click", () => closeBackdrop("reminderModal")));
$("#reminderForm").addEventListener("submit", (event) => { event.preventDefault(); const form = new FormData(event.target); const [name, company] = form.get("contact").split(" · "); reminders.push({ id: Date.now(), name, company, note: form.get("note"), time: form.get("time"), owner: "Adrian", done: false }); renderReminders(); closeBackdrop("reminderModal"); event.target.reset(); showToast("Reminder scheduled"); });

// AI workspace
$("#pauseAgentBtn").addEventListener("click", () => { agentPaused = !agentPaused; $(".agent-status-control").classList.toggle("paused", agentPaused); $(".agent-status-control>span").innerHTML = `<i></i>Naya is ${agentPaused ? "paused" : "live"}`; $("#pauseAgentBtn").textContent = agentPaused ? "Resume agent" : "Pause agent"; showToast(agentPaused ? "Naya paused" : "Naya is live"); });
$("#thresholdRange").addEventListener("input", (event) => $("#thresholdValue").textContent = `${event.target.value}%`);
$("#saveAgentBtn").addEventListener("click", () => showToast("AI configuration saved"));
$("#addSourceBtn").addEventListener("click", addInlineSource);
$("#addRuleBtn").addEventListener("click", addInlineRule);
bindSourceMenus();

// Analytics, search and settings
$("#analyticsRange").addEventListener("change", (event) => renderAnalytics(event.target.value));
$("#globalSearch").addEventListener("keydown", (event) => { if (event.key === "Enter") { switchView("contacts"); $("#contactSearch").value = event.target.value; renderContacts(event.target.value); } });
$$("[data-close-settings]").forEach((button) => button.addEventListener("click", () => closeBackdrop("settingsModal")));
$("#settingsForm").addEventListener("submit", (event) => { event.preventDefault(); const form = new FormData(event.target); $("#profileBtn strong").textContent = form.get("displayName"); closeBackdrop("settingsModal"); showToast("Workspace settings saved"); });

[$("#modalBackdrop"), $("#contactModal"), $("#newLeadModal"), $("#detailModal"), $("#reminderModal"), $("#settingsModal")].forEach((backdrop) => backdrop.addEventListener("click", (event) => { if (event.target === backdrop) backdrop.classList.remove("open"); }));
document.addEventListener("keydown", (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#globalSearch").focus(); } if (event.key === "Escape") { $$(".modal-backdrop").forEach((item) => item.classList.remove("open")); $("#notificationDrawer").classList.remove("open"); } });

renderActivity();
renderHandoffs();
renderConversationList();
renderChat();
renderKanban();
renderContacts();
renderReminders();
