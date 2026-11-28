/**
 * Static HTML for the Main Flows diagram (SAP Fiori user flow + S/4HANA admin
 * flow). Kept as a raw string and injected via dangerouslySetInnerHTML so the
 * SVG icon sprite doesn't need JSX attribute conversion. Content is static and
 * trusted (authored here), so there is no injection risk. Styles live in
 * ./flows.css, scoped under `.flowmap`.
 */
export const flowMarkup = `
<svg class="sprite" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-user" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.3"/><path d="M5.5 19a6.5 6.5 0 0 1 13 0"/></symbol>
  <symbol id="i-users" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0"/><path d="M16 6.2a3 3 0 0 1 0 5.6"/><path d="M15.5 14.3a6 6 0 0 1 5 4.7"/></symbol>
  <symbol id="i-login" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M4 12h10"/><path d="M11 9l3 3-3 3"/></symbol>
  <symbol id="i-id" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="8" cy="12" r="2.2"/><path d="M13 10h5M13 14h5"/></symbol>
  <symbol id="i-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></symbol>
  <symbol id="i-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></symbol>
  <symbol id="i-calendar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9h16M8 3v4M16 3v4"/></symbol>
  <symbol id="i-send" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L2 9l8 3 3 8z"/><path d="M22 2L10 12"/></symbol>
  <symbol id="i-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2l2.3 11h10l1.7-7H6"/></symbol>
  <symbol id="i-store" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9l1-4h14l1 4"/><path d="M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0"/><path d="M5 10v9h14v-9"/></symbol>
  <symbol id="i-book" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h10a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M17 20a2 2 0 0 1 2-2V4"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/></symbol>
  <symbol id="i-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.2"/><path d="M8.2 12l2.6 2.6L16 9"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/></symbol>
  <symbol id="i-file" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M9.5 13h5M9.5 16h5"/></symbol>
  <symbol id="i-truck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="12" height="9" rx="1"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/></symbol>
  <symbol id="i-chart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16h16"/><path d="M7 15l4-5 3 3 4-6"/></symbol>
  <symbol id="i-gear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></symbol>
  <symbol id="i-db" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/></symbol>
  <symbol id="i-share" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M12 11H6v5M12 11h6v5"/></symbol>
  <symbol id="i-filter" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16l-6 8v6l-4-2v-4z"/></symbol>
  <symbol id="i-alert" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.4"/></symbol>
  <symbol id="i-edit" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></symbol>
  <symbol id="i-key" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="12" r="4"/><path d="M11.5 12H21M18 12v3.5M15 12v2.5"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.2 2.2L15 10"/></symbol>
  <symbol id="i-grid" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="1.2"/><rect x="13" y="4" width="7" height="7" rx="1.2"/><rect x="4" y="13" width="7" height="7" rx="1.2"/><rect x="13" y="13" width="7" height="7" rx="1.2"/></symbol>
  <symbol id="i-rocket" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4c3 0 6 3 6 6l-7 7-5-5z"/><circle cx="14.5" cy="9.5" r="1.4"/><path d="M8 16c-2 .5-3 2-3 4 2 0 3.5-1 4-3"/></symbol>
  <symbol id="i-flag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 21V4"/><path d="M6 4h11l-2 3 2 3H6"/></symbol>
</svg>

<div class="wrap">
  <header class="top">
    <h1>Main Flows</h1>
    <p>KC Digital enterprise platform &middot; process map modeled on SAP Fiori &amp; SAP S/4HANA</p>
  </header>

  <div class="board">
    <section class="col" aria-label="User Flow (SAP Fiori)">
      <div class="col-title"><b>User Flow</b><span>SAP Fiori</span></div>
      <div class="flow">
        <div class="node pill"><svg class="ic"><use href="#i-play"/></svg>Start</div>
        <div class="down"></div>
        <div class="node hub"><svg class="ic"><use href="#i-users"/></svg>Onboarding</div>
        <div class="down"></div>
        <div class="branch">
          <div class="subflow">
            <div class="node step"><svg class="ic"><use href="#i-user"/></svg>New User</div>
            <div class="down"></div>
            <div class="node feat"><svg class="ic"><use href="#i-id"/></svg>Sign Up / Create SAP ID</div>
            <div class="down"></div>
            <div class="node feat"><svg class="ic"><use href="#i-edit"/></svg>Enter Details / Select Role</div>
          </div>
          <div class="subflow">
            <div class="node step"><svg class="ic"><use href="#i-login"/></svg>Existing User</div>
            <div class="down"></div>
            <div class="node feat"><svg class="ic"><use href="#i-login"/></svg>Sign In / Login<small>with SAP credentials</small></div>
            <div class="down"></div>
            <div class="node feat"><svg class="ic"><use href="#i-lock"/></svg>Enter Password / MFA</div>
          </div>
        </div>
        <div class="down"></div>
        <div class="node hub"><svg class="ic"><use href="#i-home"/></svg>Home &mdash; Fiori Launchpad</div>
        <div class="lanes">
          <div class="lane">
            <div class="node step"><svg class="ic"><use href="#i-clock"/></svg>Timesheet</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-calendar"/></svg>Create Entry</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-send"/></svg>Submit</div>
          </div>
          <div class="lane">
            <div class="node step"><svg class="ic"><use href="#i-cart"/></svg>Requisition</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-edit"/></svg>Add Line Item</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-store"/></svg>Select Vendor</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-send"/></svg>Submit</div>
          </div>
          <div class="lane">
            <div class="node step"><svg class="ic"><use href="#i-book"/></svg>Knowledge Base</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-search"/></svg>Search</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-eye"/></svg>View Article</div>
          </div>
          <div class="lane">
            <div class="node step"><svg class="ic"><use href="#i-check"/></svg>Approvals</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-bell"/></svg>Pending Items</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-file"/></svg>Action Item</div>
          </div>
        </div>
        <div class="down"></div>
        <div class="diamond"><span>Approval<br/>Decision</span></div>
        <div class="dlabels"><span>Requisition Approval</span><span>Timesheet Approval</span></div>
        <div class="down"></div>
        <div class="lane">
          <div class="node step"><svg class="ic"><use href="#i-user"/></svg>Approval Step 1<small>Manager review</small></div><i class="arr"></i>
          <div class="node step"><svg class="ic"><use href="#i-chart"/></svg>Approval Step 2<small>Finance review</small></div>
        </div>
        <div class="down"></div>
        <div class="node feat"><svg class="ic"><use href="#i-bell"/></svg>Notifications</div>
        <div class="down"></div>
        <div class="lane">
          <div class="node feat"><svg class="ic"><use href="#i-truck"/></svg>Order Tracking</div>
          <div class="node feat"><svg class="ic"><use href="#i-chart"/></svg>Status Update</div>
        </div>
        <div class="down"></div>
        <div class="node pill"><svg class="ic"><use href="#i-flag"/></svg>Complete Task</div>
      </div>
    </section>

    <section class="col" aria-label="Admin Flow (SAP S/4HANA)">
      <div class="col-title"><b>Admin Flow</b><span>SAP S/4HANA</span></div>
      <div class="flow">
        <div class="node pill"><svg class="ic"><use href="#i-play"/></svg>Start</div>
        <div class="down"></div>
        <div class="lane">
          <div class="node step"><svg class="ic"><use href="#i-key"/></svg>System Login</div>
          <div class="node acct"><svg class="ic"><use href="#i-shield"/></svg>Administrator Account</div>
        </div>
        <div class="down"></div>
        <div class="node hub"><svg class="ic"><use href="#i-grid"/></svg>System Dashboard<small>SAP S/4HANA console</small></div>
        <div class="lanes">
          <div class="lane">
            <div class="node step"><svg class="ic"><use href="#i-users"/></svg>User Management</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-edit"/></svg>Create / Edit User</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-grid"/></svg>Define Roles / Perms</div>
          </div>
          <div class="lane">
            <div class="node step"><svg class="ic"><use href="#i-gear"/></svg>System Configuration</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-db"/></svg>Master Data Set-up</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-share"/></svg>Process Flows</div>
          </div>
          <div class="lane">
            <div class="node step"><svg class="ic"><use href="#i-chart"/></svg>Reporting &amp; Analytics</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-filter"/></svg>Data Extraction</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-chart"/></svg>View Dashboards</div>
          </div>
          <div class="lane">
            <div class="node step"><svg class="ic"><use href="#i-alert"/></svg>Monitoring</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-file"/></svg>View Logs</div><i class="arr"></i>
            <div class="node feat"><svg class="ic"><use href="#i-bell"/></svg>Trigger Alerts</div>
          </div>
        </div>
        <div class="down"></div>
        <div class="diamond"><span>Admin<br/>Decision</span></div>
        <div class="dlabels"><span>New Business<br/>Process Config</span><span style="text-align:right">System<br/>Upgrade</span></div>
        <div class="down"></div>
        <div class="node step"><svg class="ic"><use href="#i-gear"/></svg>Configure Process<small>Workflow Designer</small></div>
        <div class="down"></div>
        <div class="node feat"><svg class="ic"><use href="#i-check"/></svg>Test &amp; Validate</div>
        <div class="down"></div>
        <div class="node feat"><svg class="ic"><use href="#i-rocket"/></svg>Deploy Change</div>
        <div class="down"></div>
        <div class="node feat"><svg class="ic"><use href="#i-search"/></svg>Post-Deployment Review</div>
        <div class="down"></div>
        <div class="node pill"><svg class="ic"><use href="#i-flag"/></svg>System Maintenance Complete</div>
      </div>
    </section>
  </div>

  <div class="legend">
    <h2>Combined Legend</h2>
    <div class="items">
      <div class="it"><span class="swatch sw-se"></span> Start / End</div>
      <div class="it"><span class="swatch sw-hub"></span> Main Hub / Step</div>
      <div class="it"><span class="swatch sw-step"></span> Step / Sub-process</div>
      <div class="it"><span class="swatch sw-feat"></span> Feature / Task</div>
      <div class="it"><span class="sw-type"><svg class="ic" style="width:18px;height:18px"><use href="#i-users"/></svg></span> Employee / Administrator type</div>
      <div class="it"><span class="sw-type"><svg class="ic" style="width:18px;height:18px"><use href="#i-edit"/></svg></span> User action / feature</div>
      <div class="it"><span class="sw-dia"></span> Decision</div>
    </div>
  </div>
</div>
`;
