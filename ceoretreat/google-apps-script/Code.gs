/**
 * ============================================================
 * REDAN CEO Retreat 2026 — Google Sheets Backend
 * ============================================================
 *
 * SETUP INSTRUCTIONS (do this once):
 *
 * 1. Go to script.google.com
 * 2. Create a new project, name it "REDAN Retreat 2026"
 * 3. Delete all existing code and paste this entire file
 * 4. Click the floppy disk icon to Save
 * 5. Click "Deploy" → "New deployment"
 * 6. Click the gear icon next to "Type" → select "Web app"
 * 7. Set:
 *      Description:        REDAN Retreat 2026
 *      Execute as:         Me (your Google account)
 *      Who has access:     Anyone
 * 8. Click "Deploy"
 * 9. Click "Authorize access" → choose your Google account
 *    → click "Advanced" → "Go to REDAN Retreat 2026 (unsafe)"
 *    → click "Allow"
 * 10. COPY the Web app URL — it looks like:
 *     https://script.google.com/macros/s/AKfycb.../exec
 * 11. Paste that URL into the website HTML (see instructions in DEPLOYMENT-GUIDE.md)
 *
 * The script will automatically create a Google Sheet named
 * "REDAN CEO Retreat 2026 — Registrations" in your Google Drive.
 * ============================================================
 */

// ── CONFIG ──────────────────────────────────────────────────
var SHEET_NAME   = 'REDAN CEO Retreat 2026 — Registrations';
var EVENT_NAME   = 'REDAN CEO Retreat 2026';
var EVENT_DATE   = 'March 25–27, 2026 · Marriott Hotel, Nairobi, Kenya';
var SEND_EMAIL   = true;   // Set to false to disable confirmation emails
var ADMIN_EMAIL  = '';     // Optional: your email to receive a copy of each registration
                           // Leave as '' to skip admin notifications

// ID prefix and character set
var ID_PREFIX    = 'REDAN-';
var ID_CHARS     = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';  // 32 chars, no O/I confusion
var ID_LENGTH    = 8;

// ── COLUMN HEADERS ───────────────────────────────────────────
var HEADERS = [
  'Registration ID',
  'Submitted At',
  'Participant Name',
  'Position / Title',
  'Company Name',
  'Company Address',
  'Telephone',
  'Email',
  'How They Heard',
  'Comments',
  'Registration Fee (USD)',
  'Payment Status',
  'Notes'
];


// ── MAIN ENTRY POINT ─────────────────────────────────────────
// Handles POST from the website form
function doPost(e) {
  try {
    var raw  = e.postData ? e.postData.contents : '';
    var data = JSON.parse(raw);

    // Generate unique Registration ID
    var regId = generateId();

    // Get or create the sheet
    var sheet = getOrCreateSheet();

    // Build the row
    var now  = new Date();
    var fee  = determineFee(now);
    var row  = [
      regId,
      Utilities.formatDate(now, 'Africa/Lagos', 'yyyy-MM-dd HH:mm:ss'),
      sanitise(data.participantName),
      sanitise(data.position),
      sanitise(data.companyName),
      sanitise(data.companyAddress),
      sanitise(data.telephone),
      sanitise(data.email),
      sanitise(data.referralSource),
      sanitise(data.comments || ''),
      fee,
      'Pending Payment',
      ''
    ];

    sheet.appendRow(row);

    // Auto-resize columns for readability
    try { sheet.autoResizeColumns(1, HEADERS.length); } catch(ex) {}

    // Send confirmation email to registrant
    if (SEND_EMAIL && data.email && data.email.indexOf('@') > 0) {
      sendConfirmationEmail(data, regId, fee);
    }

    // Send admin notification
    if (ADMIN_EMAIL) {
      sendAdminEmail(data, regId, fee);
    }

    return jsonResponse({ success: true, registrationId: regId, registrationFee: fee });

  } catch (err) {
    Logger.log('doPost error: ' + err.toString());
    return jsonResponse({ success: false, error: err.toString() }, 500);
  }
}

// Handles GET requests (health check / test)
function doGet(e) {
  return jsonResponse({
    status: 'ok',
    service: 'REDAN CEO Retreat 2026 Registration API',
    timestamp: new Date().toISOString()
  });
}


// ── SHEET HELPERS ────────────────────────────────────────────
function getOrCreateSheet() {
  var ss;

  // Try to find existing sheet by name in Drive
  var files = DriveApp.getFilesByName(SHEET_NAME);
  if (files.hasNext()) {
    var file = files.next();
    ss = SpreadsheetApp.openById(file.getId());
  } else {
    // Create new spreadsheet
    ss = SpreadsheetApp.create(SHEET_NAME);
    var sheet = ss.getActiveSheet();
    sheet.setName('Registrations');

    // Add headers
    sheet.appendRow(HEADERS);

    // Style header row
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setBackground('#0a0e1a');
    headerRange.setFontColor('#d4af37');
    headerRange.setFontWeight('bold');
    headerRange.setFontSize(11);
    sheet.setFrozenRows(1);

    // Set column widths
    sheet.setColumnWidth(1, 160);   // Reg ID
    sheet.setColumnWidth(2, 180);   // Submitted At
    sheet.setColumnWidth(3, 200);   // Name
    sheet.setColumnWidth(4, 180);   // Position
    sheet.setColumnWidth(5, 200);   // Company
    sheet.setColumnWidth(6, 250);   // Address
    sheet.setColumnWidth(7, 160);   // Telephone
    sheet.setColumnWidth(8, 220);   // Email
    sheet.setColumnWidth(9, 150);   // Referral
    sheet.setColumnWidth(10, 200);  // Comments
    sheet.setColumnWidth(11, 140);  // Fee
    sheet.setColumnWidth(12, 140);  // Status
    sheet.setColumnWidth(13, 200);  // Notes

    Logger.log('Created new sheet: ' + ss.getUrl());
    return sheet;
  }

  var sheet = ss.getSheetByName('Registrations') || ss.getActiveSheet();
  return sheet;
}


// ── ID GENERATION ────────────────────────────────────────────
function generateId() {
  // Try up to 10 times to get a unique ID
  for (var attempt = 0; attempt < 10; attempt++) {
    var id = ID_PREFIX;
    for (var i = 0; i < ID_LENGTH; i++) {
      id += ID_CHARS[Math.floor(Math.random() * ID_CHARS.length)];
    }
    if (!idExists(id)) return id;
  }
  // Fallback: timestamp-based
  return ID_PREFIX + Date.now().toString(36).toUpperCase();
}

function idExists(id) {
  try {
    var sheet = getOrCreateSheet();
    var data  = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (data[i][0] === id) return true;
    }
  } catch(e) {}
  return false;
}


// ── FEE CALCULATION ──────────────────────────────────────────
function determineFee(date) {
  var y  = date.getFullYear();
  var mo = date.getMonth() + 1;  // 1-indexed
  var d  = date.getDate();

  if (y === 2026 && mo === 3 && d >= 1 && d <= 15)  return 2000;
  if (y === 2026 && mo === 2 && d >= 16 && d <= 28) return 1500;
  // Default fallback
  return 1500;
}


// ── EMAIL: REGISTRANT CONFIRMATION ───────────────────────────
function sendConfirmationEmail(data, regId, fee) {
  var name    = data.participantName || 'Executive';
  var company = data.companyName || '';
  var email   = data.email;

  var subject = '[REDAN CEO Retreat 2026] Registration Received — ' + regId;

  var htmlBody = [
    '<div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;background:#05080f;color:#e8e0d0;padding:40px 32px;border-top:4px solid #d4af37">',

    '<div style="margin-bottom:32px">',
    '<p style="font-size:10px;letter-spacing:0.3em;text-transform:uppercase;color:#b8860b;margin:0 0 6px">Real Estate Developers Association of Nigeria</p>',
    '<h1 style="font-size:28px;color:#d4af37;margin:0;font-weight:700">CEO Retreat 2026</h1>',
    '<p style="font-size:13px;color:rgba(255,255,255,0.4);margin:4px 0 0">March 25–27 &nbsp;·&nbsp; Marriott Hotel, Nairobi, Kenya</p>',
    '</div>',

    '<p style="font-size:16px;color:rgba(255,255,255,0.85)">Dear ' + name + ',</p>',
    '<p style="font-size:14px;color:rgba(255,255,255,0.6);line-height:1.8">',
    'Thank you for registering for the <strong style="color:#d4af37">REDAN CEO Retreat 2026</strong>. ',
    'Your registration has been received and is pending payment confirmation.',
    '</p>',

    '<div style="background:rgba(212,175,55,0.06);border:1px solid rgba(212,175,55,0.25);border-top:3px solid #d4af37;padding:24px;margin:28px 0">',
    '<p style="font-size:10px;letter-spacing:0.25em;text-transform:uppercase;color:rgba(255,255,255,0.35);margin:0 0 8px">Your Registration ID</p>',
    '<p style="font-family:\'Courier New\',monospace;font-size:32px;font-weight:700;color:#d4af37;letter-spacing:0.1em;margin:0">' + regId + '</p>',
    '<p style="font-size:12px;color:rgba(255,255,255,0.35);margin:8px 0 0">Quote this ID in all payment communications</p>',
    '</div>',

    '<table style="width:100%;border-collapse:collapse;margin-bottom:28px">',
    '<tr><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;color:rgba(255,255,255,0.35);width:40%">Participant</td>',
    '<td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px;color:rgba(255,255,255,0.85)">' + name + '</td></tr>',
    '<tr><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;color:rgba(255,255,255,0.35)">Company</td>',
    '<td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px;color:rgba(255,255,255,0.85)">' + company + '</td></tr>',
    '<tr><td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;color:rgba(255,255,255,0.35)">Registration Fee</td>',
    '<td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.06);font-size:13px;color:#d4af37;font-weight:700">$' + Number(fee).toLocaleString() + ' USD</td></tr>',
    '<tr><td style="padding:10px 0;font-size:12px;color:rgba(255,255,255,0.35)">Payment Status</td>',
    '<td style="padding:10px 0;font-size:13px;color:#fbbf24">Pending Payment</td></tr>',
    '</table>',

    '<div style="background:rgba(245,158,11,0.06);border-left:3px solid rgba(245,158,11,0.5);padding:16px 20px;margin-bottom:28px">',
    '<p style="font-size:13px;color:#fbbf24;font-weight:600;margin:0 0 6px">&#9888; Next Step: Complete Your Payment</p>',
    '<p style="font-size:13px;color:rgba(251,191,36,0.7);line-height:1.7;margin:0">',
    'Your seat is only confirmed upon receipt of payment. Please contact one of our coordinators on WhatsApp with your Registration ID to arrange payment.',
    '</p>',
    '</div>',

    '<p style="font-size:13px;color:rgba(255,255,255,0.5);margin-bottom:6px;font-weight:600">Contact Coordinators on WhatsApp:</p>',
    '<p style="font-size:14px;color:#25D366;margin:6px 0">&#128222; Dr. Roland Igbinoba &nbsp;—&nbsp; +234 805 555 9244</p>',
    '<p style="font-size:14px;color:#25D366;margin:6px 0 28px">&#128222; Dr. Kunle Aderemi &nbsp;—&nbsp; +234 903 121 6666</p>',

    '<div style="border-top:1px solid rgba(255,255,255,0.08);padding-top:24px;font-size:11px;color:rgba(255,255,255,0.22);line-height:1.8">',
    '<strong style="color:rgba(184,134,11,0.6)">REDAN CEO Retreat 2026</strong><br>',
    'March 25–27, 2026 &nbsp;·&nbsp; Marriott Hotel, Nairobi, Kenya<br>',
    'Organised by REDAN &times; Pison Housing Company<br>',
    'ceoretreat.redanonline.org',
    '</div>',

    '</div>'
  ].join('\n');

  var plainBody = [
    'REDAN CEO Retreat 2026 — Registration Confirmation',
    '===================================================',
    '',
    'Dear ' + name + ',',
    '',
    'Your registration has been received. Details below:',
    '',
    'Registration ID : ' + regId,
    'Participant     : ' + name,
    'Company         : ' + company,
    'Fee             : $' + Number(fee).toLocaleString() + ' USD',
    'Status          : Pending Payment',
    '',
    'NEXT STEP: Contact a coordinator on WhatsApp with your Registration ID to complete payment:',
    '',
    'Dr. Roland Igbinoba  +234 805 555 9244',
    'Dr. Kunle Aderemi    +234 903 121 6666',
    '',
    '---',
    EVENT_NAME + ' — ' + EVENT_DATE,
    'ceoretreat.redanonline.org'
  ].join('\n');

  MailApp.sendEmail({
    to:       email,
    subject:  subject,
    body:     plainBody,
    htmlBody: htmlBody,
    name:     'REDAN CEO Retreat 2026'
  });
}


// ── EMAIL: ADMIN NOTIFICATION ─────────────────────────────────
function sendAdminEmail(data, regId, fee) {
  if (!ADMIN_EMAIL) return;

  var subject = '[NEW REGISTRATION] ' + regId + ' — ' + data.participantName;
  var body = [
    'New registration received for REDAN CEO Retreat 2026.',
    '',
    'Registration ID : ' + regId,
    'Name            : ' + data.participantName,
    'Position        : ' + data.position,
    'Company         : ' + data.companyName,
    'Address         : ' + data.companyAddress,
    'Telephone       : ' + data.telephone,
    'Email           : ' + data.email,
    'Heard via       : ' + data.referralSource,
    'Comments        : ' + (data.comments || '—'),
    'Fee             : $' + Number(fee).toLocaleString() + ' USD',
    'Status          : Pending Payment',
    '',
    'View all registrations in Google Sheets.',
  ].join('\n');

  MailApp.sendEmail({
    to:      ADMIN_EMAIL,
    subject: subject,
    body:    body,
    name:    'REDAN Retreat Registration System'
  });
}


// ── UTILITIES ────────────────────────────────────────────────
function sanitise(val) {
  if (val === null || val === undefined) return '';
  return String(val).replace(/<[^>]*>/g, '').trim().substring(0, 500);
}

function jsonResponse(obj, code) {
  var output = ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
  return output;
}
