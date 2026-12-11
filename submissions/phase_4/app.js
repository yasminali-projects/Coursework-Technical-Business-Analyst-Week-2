/**
 * Smart-Recovery Portal — Phase 1 Prototype
 * Client-Side State Management (app.js)
 * 
 * sessionStorage-based lightweight state management for:
 * - Customer account data
 * - Reason codes & fallout paths
 * - Last step reached (for incomplete sessions & re-entry)
 * - Prior commitment history (for Broken_P2P re-entry)
 * - Callback outcomes (for queue observability)
 * - Append-only audit trail
 */

// Audit Trail Management
function appendAuditEntry(screen, action) {
    const audit = JSON.parse(sessionStorage.getItem('auditTrail') || '[]');
    const timestamp = new Date().toLocaleString('en-GB', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    });
    
    audit.push({
        timestamp: timestamp,
        screen: screen,
        action: action
    });
    
    sessionStorage.setItem('auditTrail', JSON.stringify(audit));
    console.log(`[${timestamp}] ${screen}: ${action}`);
}

// Initialize session on page load
document.addEventListener('DOMContentLoaded', function() {
    const auditTrail = sessionStorage.getItem('auditTrail');
    if (!auditTrail) {
        sessionStorage.setItem('auditTrail', JSON.stringify([]));
        appendAuditEntry('Portal', 'Session started');
    }
});

// Reason Codes (Character-for-character match to Jira Backlog CSV)
const REASON_CODES = {
    EXCLUDED_COHORT: 'Excluded_Cohort',
    IDV_FAILURE: 'IDV_Failure',
    HARDSHIP_VULNERABILITY: 'Hardship_Vulnerability',
    INELIGIBLE_PLAN: 'Ineligible_Plan',
    INCOMPLETE_SESSION: 'Incomplete_Session',
    BROKEN_P2P: 'Broken_P2P',
    COMMITMENT_FULFILLED: 'Commitment_Fulfilled',
    LEGAL_HOLD: 'Legal_Hold',
    COMPLAINT_HOLD: 'Complaint_Hold'
};

// Initialize customer data (from index.html)
function initializeCustomerData() {
    const existingRef = sessionStorage.getItem('accountRef');
    if (!existingRef) {
        applyPersonaData('happy-path');
    } else if (!sessionStorage.getItem('customerName')) {
        sessionStorage.setItem('customerName', PERSONAS['happy-path'].customerName);
    }
}

// Demo personas: one fictional UK customer per case type
const PERSONAS = {
    'happy-path': { key: 'happy-path', scenario: 'happy-path', customerName: 'Sarah Mitchell', accountRef: 'UK-C-2024-0847', overdueBal: '420.00', originalDueDate: '10 Oct 2026', delinquencyStage: 'early', riskFlag: 'N', caseLabel: 'Happy path - eligible early-stage, low-risk' },
    'idv-fail': { key: 'idv-fail', scenario: 'idv-fail', customerName: 'James Patel', accountRef: 'UK-C-2024-1123', overdueBal: '310.50', originalDueDate: '22 Oct 2026', delinquencyStage: 'early', riskFlag: 'N', caseLabel: 'Failed identity verification (IDV_Failure)' },
    'ineligible-plan': { key: 'ineligible-plan', scenario: 'ineligible-plan', customerName: 'Olivia Thompson', accountRef: 'UK-C-2024-1290', overdueBal: '180.00', originalDueDate: '15 Oct 2026', delinquencyStage: 'early', riskFlag: 'N', caseLabel: 'Ineligible plan / out-of-window (Ineligible_Plan)' },
    'hardship-hold': { key: 'hardship-hold', scenario: 'hardship-hold', customerName: 'Mohammed Rahman', accountRef: 'UK-C-2024-1406', overdueBal: '560.00', originalDueDate: '05 Oct 2026', delinquencyStage: 'early', riskFlag: 'N', caseLabel: 'Hardship / vulnerability (Hardship_Vulnerability)' },
    'legal-hold': { key: 'legal-hold', scenario: 'legal-hold', customerName: 'Emma Clarke', accountRef: 'UK-C-2024-1517', overdueBal: '740.00', originalDueDate: '28 Sep 2026', delinquencyStage: 'early', riskFlag: 'N', caseLabel: 'Mid-flow legal hold (Legal_Hold)' },
    'complaint-hold': { key: 'complaint-hold', scenario: 'complaint-hold', customerName: "Liam O'Connor", accountRef: 'UK-C-2024-1632', overdueBal: '295.00', originalDueDate: '18 Oct 2026', delinquencyStage: 'early', riskFlag: 'N', caseLabel: 'Mid-flow complaint hold (Complaint_Hold)' },
    'broken-p2p-reentry': { key: 'broken-p2p-reentry', scenario: 'broken-p2p-reentry', customerName: 'Aisha Khan', accountRef: 'UK-C-2024-1745', overdueBal: '390.00', originalDueDate: '01 Oct 2026', delinquencyStage: 'early', riskFlag: 'N', caseLabel: 'Broken promise re-entry (Broken_P2P)', brokenP2PHistory: 'P2P of 20 Nov 2026 for GBP 390.00 not fulfilled (Broken_P2P)' },
    'abandoned': { key: 'abandoned', scenario: 'abandoned', customerName: 'Tom Williams', accountRef: 'UK-C-2024-1858', overdueBal: '265.00', originalDueDate: '12 Oct 2026', delinquencyStage: 'early', riskFlag: 'N', caseLabel: 'Abandoned session (Incomplete_Session)' },
    'excluded-cohort': { key: 'excluded-cohort', scenario: 'happy-path', customerName: 'George Bennett', accountRef: 'UK-C-2024-1960', overdueBal: '1850.00', originalDueDate: '14 Aug 2026', delinquencyStage: 'mid', riskFlag: 'Y', caseLabel: 'Excluded cohort - mid-stage, high-risk (Excluded_Cohort)' }
};

// Every sessionStorage key written during a customer flow
const FLOW_STATE_KEYS = [
    'reasonCode', 'lastStepReached', 'priorityVulnerabilityFlag', 'brokenP2PHistory',
    'commitmentType', 'commitmentDate', 'paymentDate', 'paymentMethod',
    'numInstalments', 'instalmentAmount', 'startDate', 'callbackOutcomes',
    'idvResult', 'idvAttempted', 'notes'
];

function applyPersonaData(key) {
    const p = PERSONAS[key] || PERSONAS['happy-path'];
    sessionStorage.setItem('customerName', p.customerName);
    sessionStorage.setItem('accountRef', p.accountRef);
    sessionStorage.setItem('overdueBal', p.overdueBal);
    sessionStorage.setItem('originalDueDate', p.originalDueDate);
    sessionStorage.setItem('delinquencyStage', p.delinquencyStage);
    sessionStorage.setItem('riskFlag', p.riskFlag);
    sessionStorage.setItem('persona', p.key);
    sessionStorage.setItem('demoScenario', p.scenario);
    return p;
}

function setPersona(key) {
    if (!PERSONAS[key]) return;
    FLOW_STATE_KEYS.forEach(k => sessionStorage.removeItem(k));
    const p = applyPersonaData(key);
    if (p.brokenP2PHistory) {
        sessionStorage.setItem('brokenP2PHistory', p.brokenP2PHistory);
    }
    sessionStorage.setItem('auditTrail', JSON.stringify([]));
    appendAuditEntry('Demo', `Demo customer loaded: ${p.customerName} (${p.caseLabel})`);
    window.location.href = 'index.html';
}

function getPersona() {
    const key = sessionStorage.getItem('persona') || 'happy-path';
    return PERSONAS[key] || PERSONAS['happy-path'];
}

function resetSession() {
    sessionStorage.clear();
    window.location.href = 'index.html';
}

// Store commitment details
function storeCommitment(type, details) {
    sessionStorage.setItem('commitmentType', type);
    sessionStorage.setItem('commitmentDate', new Date().toISOString());
    if (type === 'P2P') {
        sessionStorage.setItem('paymentDate', details.paymentDate);
        sessionStorage.setItem('paymentMethod', details.paymentMethod);
    } else if (type === 'InstallmentPlan') {
        sessionStorage.setItem('numInstalments', details.numInstalments);
        sessionStorage.setItem('instalmentAmount', details.instalmentAmount);
        sessionStorage.setItem('startDate', details.startDate);
    }
}

// Get current commitment
function getCurrentCommitment() {
    const type = sessionStorage.getItem('commitmentType');
    if (!type) return null;
    
    return {
        type: type,
        date: sessionStorage.getItem('commitmentDate'),
        paymentDate: sessionStorage.getItem('paymentDate'),
        paymentMethod: sessionStorage.getItem('paymentMethod'),
        numInstalments: sessionStorage.getItem('numInstalments'),
        instalmentAmount: sessionStorage.getItem('instalmentAmount'),
        startDate: sessionStorage.getItem('startDate')
    };
}

// Record fallout reason code
function recordFallout(reasonCode, lastStep, details = {}) {
    sessionStorage.setItem('reasonCode', reasonCode);
    sessionStorage.setItem('lastStepReached', lastStep);
    
    if (details.priorityVulnerabilityFlag) {
        sessionStorage.setItem('priorityVulnerabilityFlag', details.priorityVulnerabilityFlag);
    } else {
        // Only hardship/vulnerability cases carry the PRIORITY flag; Legal/Complaint holds never inherit a stale one
        sessionStorage.removeItem('priorityVulnerabilityFlag');
    }
    if (details.brokenP2PHistory) {
        sessionStorage.setItem('brokenP2PHistory', details.brokenP2PHistory);
    }
    
    appendAuditEntry('Fallout', `Reason code: ${reasonCode}; Last step: ${lastStep}`);
}

// Get fallout details
function getFalloutDetails() {
    return {
        reasonCode: sessionStorage.getItem('reasonCode'),
        lastStep: sessionStorage.getItem('lastStepReached'),
        priorityVulnerabilityFlag: sessionStorage.getItem('priorityVulnerabilityFlag'),
        brokenP2PHistory: sessionStorage.getItem('brokenP2PHistory')
    };
}

// Validate P2P date (within 30 days of original due date)
function validateP2PDate(paymentDate, originalDueDate) {
    const original = new Date(originalDueDate);
    const max = new Date(original);
    max.setDate(max.getDate() + 30);
    
    const payment = new Date(paymentDate);
    
    if (payment > max) {
        return { valid: false, reason: 'Payment date exceeds 30-day window' };
    }
    return { valid: true };
}

// Validate instalment amount (minimum floor: £100)
function validateInstalmentAmount(totalAmount, numInstalments, minFloor = 100) {
    const perInstalment = totalAmount / numInstalments;
    if (perInstalment < minFloor) {
        return { valid: false, reason: `Each instalment (£${perInstalment.toFixed(2)}) below minimum of £${minFloor}` };
    }
    return { valid: true };
}

// Simulate hold-check (returns: clean, hardship, legal, complaint)
function simulateHoldCheck() {
    const statuses = ['clean', 'hardship', 'legal', 'complaint'];
    return statuses[Math.floor(Math.random() * statuses.length)];
}

// Process hold-check result
function processHoldCheckResult(status) {
    switch (status) {
        case 'clean':
            appendAuditEntry('Hold-Check', 'Status: Clean; proceeding to confirmation');
            return { proceed: true };
        case 'hardship':
            recordFallout(REASON_CODES.HARDSHIP_VULNERABILITY, 'promise-to-pay-or-plan', {
                priorityVulnerabilityFlag: 'Alert_Rep_TL_Queue'
            });
            return { proceed: false, routeTo: 'routed-support.html' };
        case 'legal':
            recordFallout(REASON_CODES.LEGAL_HOLD, 'promise-to-pay-or-plan');
            return { proceed: false, routeTo: 'routed-support.html' };
        case 'complaint':
            recordFallout(REASON_CODES.COMPLAINT_HOLD, 'promise-to-pay-or-plan');
            return { proceed: false, routeTo: 'routed-support.html' };
        default:
            return { proceed: true };
    }
}

// Generate commitment reference
function generateCommitmentReference() {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const random = String(Math.floor(Math.random() * 10000)).padStart(5, '0');
    return `P2P-${date}-${random}`;
}

// Log callback outcome
function logCallbackOutcome(outcome) {
    const outcomes = JSON.parse(sessionStorage.getItem('callbackOutcomes') || '[]');
    outcomes.push({
        timestamp: new Date().toLocaleString('en-GB'),
        outcome: outcome
    });
    sessionStorage.setItem('callbackOutcomes', JSON.stringify(outcomes));
    appendAuditEntry('Callback', `Outcome: ${outcome}`);
}

// Get session summary (for debugging/review)
function getSessionSummary() {
    return {
        accountRef: sessionStorage.getItem('accountRef'),
        balance: sessionStorage.getItem('overdueBal'),
        reasonCode: sessionStorage.getItem('reasonCode'),
        lastStep: sessionStorage.getItem('lastStepReached'),
        commitmentType: sessionStorage.getItem('commitmentType'),
        auditTrail: JSON.parse(sessionStorage.getItem('auditTrail') || '[]')
    };
}

// Clear session (for testing/reset)
function clearSession() {
    if (confirm('Clear entire session? This cannot be undone.')) {
        sessionStorage.clear();
        window.location.href = 'index.html';
    }
}

// Demo Scenario Switcher (for reviewers to test exception paths)
function setDemoScenario(scenario) {
    sessionStorage.setItem('demoScenario', scenario);
    appendAuditEntry('Demo Scenario', `Set to: ${scenario}`);
}

function getDemoScenario() {
    return sessionStorage.getItem('demoScenario') || 'happy-path';
}

// Get story ID for current screen (injected by each HTML file)
function getStoryIdBadges() {
    return window.STORY_IDS || [];
}

// Export for console access
window.SmartRecoveryPortal = {
    REASON_CODES,
    recordFallout,
    getFalloutDetails,
    validateP2PDate,
    validateInstalmentAmount,
    simulateHoldCheck,
    processHoldCheckResult,
    generateCommitmentReference,
    logCallbackOutcome,
    getSessionSummary,
    appendAuditEntry,
    getCurrentCommitment,
    clearSession,
    setDemoScenario,
    getDemoScenario,
    getStoryIdBadges,
    PERSONAS,
    setPersona,
    getPersona,
    resetSession
};

// Initialize on first load
initializeCustomerData();

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Inject a single collapsed demo-tools panel on every page
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('demo-scenario-bar')) return;
    const activeKey = getPersona().key;
    const cards = Object.keys(PERSONAS).map(key => {
        const p = PERSONAS[key];
        return `<button type="button" class="persona-card${key === activeKey ? ' active' : ''}" data-persona="${escapeHtml(key)}"${key === activeKey ? ' aria-pressed="true"' : ' aria-pressed="false"'}>
            <strong>${escapeHtml(p.customerName)}</strong>
            <span class="persona-ref">${escapeHtml(p.accountRef)}</span>
            <span class="persona-case">${escapeHtml(p.caseLabel)}</span>
        </button>`;
    }).join('');

    const bar = document.createElement('div');
    bar.id = 'demo-scenario-bar';
    bar.className = 'demo-scenario-bar';
    bar.innerHTML = `
        <details class="demo-scenarios-menu">
            <summary>Demo tools - reviewer only (not part of the product)</summary>
            <h3>Demo customers - pick a case type</h3>
            <div class="persona-grid">${cards}</div>
            <p class="demo-note">Loads that customer's details and resets the session, then restarts at the landing page.</p>
            <div class="scenario-buttons">
                <button type="button" class="btn btn-small btn-danger" data-reset="1">Reset session</button>
            </div>
            <p class="demo-note">Everything in this panel exists only to demo the Phase 1 exception paths. Real customers never see it.</p>
        </details>
    `;
    bar.addEventListener('click', function(e) {
        const persona = e.target.closest('[data-persona]');
        if (persona) { setPersona(persona.getAttribute('data-persona')); return; }
        if (e.target.closest('[data-reset]')) resetSession();
    });
    document.body.insertBefore(bar, document.body.firstChild);
}, false);

