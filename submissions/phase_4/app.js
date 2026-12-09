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
        sessionStorage.setItem('accountRef', 'UK-C-2024-0847');
        sessionStorage.setItem('overdueBal', '420.00');
        sessionStorage.setItem('originalDueDate', '15 Nov 2026');
        sessionStorage.setItem('delinquencyStage', 'early');
        sessionStorage.setItem('riskFlag', 'N');
    }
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
    getStoryIdBadges
};

// Initialize on first load
initializeCustomerData();

// Inject demo scenario bar on page load (global)
document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('demo-scenario-bar')) {
        const bar = document.createElement('div');
        bar.id = 'demo-scenario-bar';
        bar.className = 'demo-scenario-bar';
        bar.innerHTML = `
            <details class="demo-scenarios-menu">
                <summary>🎬 Demo Scenario Switcher (Reviewer Mode)</summary>
                <div class="scenario-buttons">
                    <button onclick="SmartRecoveryPortal.setDemoScenario('happy-path'); location.reload();" class="btn btn-small ${getDemoScenario() === 'happy-path' ? 'active' : ''}">Happy Path</button>
                    <button onclick="SmartRecoveryPortal.setDemoScenario('idv-fail'); location.reload();" class="btn btn-small ${getDemoScenario() === 'idv-fail' ? 'active' : ''}">IDV Fail</button>
                    <button onclick="SmartRecoveryPortal.setDemoScenario('ineligible-plan'); location.reload();" class="btn btn-small ${getDemoScenario() === 'ineligible-plan' ? 'active' : ''}">Ineligible Plan</button>
                    <button onclick="SmartRecoveryPortal.setDemoScenario('hardship-hold'); location.reload();" class="btn btn-small ${getDemoScenario() === 'hardship-hold' ? 'active' : ''}">Hardship Hold</button>
                    <button onclick="SmartRecoveryPortal.setDemoScenario('legal-hold'); location.reload();" class="btn btn-small ${getDemoScenario() === 'legal-hold' ? 'active' : ''}">Legal Hold</button>
                    <button onclick="SmartRecoveryPortal.setDemoScenario('complaint-hold'); location.reload();" class="btn btn-small ${getDemoScenario() === 'complaint-hold' ? 'active' : ''}">Complaint Hold</button>
                    <button onclick="SmartRecoveryPortal.setDemoScenario('broken-p2p-reentry'); location.reload();" class="btn btn-small ${getDemoScenario() === 'broken-p2p-reentry' ? 'active' : ''}">Broken P2P Re-Entry</button>
                    <button onclick="SmartRecoveryPortal.setDemoScenario('abandoned'); location.reload();" class="btn btn-small ${getDemoScenario() === 'abandoned' ? 'active' : ''}">Abandoned 24h</button>
                    <button onclick="SmartRecoveryPortal.clearSession();" class="btn btn-small btn-danger">Reset Session</button>
                </div>
            </details>
        `;
        document.body.insertBefore(bar, document.body.firstChild);
    }
}, false);
