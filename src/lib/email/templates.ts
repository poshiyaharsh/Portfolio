import { CATEGORY_EMAIL_CONFIG, type InquiryCategory } from '@/lib/email/categories';
import { BRAND_COLORS, renderExecutiveLayout, VERIFIED_LINKS } from '@/lib/email/layout';
import {
  escapeHtml,
  formatSafeMessageHtml,
  formatSafeSubject,
  formatSubmissionTimestamp,
  stripHeaderNewlines,
} from '@/lib/email/sanitize';

export interface ContactEmailInput {
  name: string;
  email: string;
  subject: string;
  inquiryType: InquiryCategory;
  company?: string;
  message: string;
}

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

/**
 * Template A: Executive Owner Notification sent to Harsh Poshiya.
 */
export function renderOwnerNotificationEmail(
  input: ContactEmailInput,
  submittedAtIso = new Date().toISOString()
): RenderedEmail {
  const cfg = CATEGORY_EMAIL_CONFIG[input.inquiryType];
  const safeName = stripHeaderNewlines(input.name);
  const safeEmail = stripHeaderNewlines(input.email);
  const safeSubject = formatSafeSubject(input.subject);
  const safeCompany = input.company ? stripHeaderNewlines(input.company) : '';
  const timestamp = formatSubmissionTimestamp(submittedAtIso);

  const htmlName = escapeHtml(safeName);
  const htmlEmail = escapeHtml(safeEmail);
  const htmlSubject = escapeHtml(safeSubject);
  const htmlCompany = escapeHtml(safeCompany);
  const htmlMessage = formatSafeMessageHtml(input.message);
  const mailtoReply = `mailto:${encodeURIComponent(safeEmail)}?subject=${encodeURIComponent(`Re: ${safeSubject}`)}`;

  const bodyHtml = `
    <div style="font-size:11px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:${cfg.accentColor};">
      ${escapeHtml(cfg.category)}
    </div>
    <h1 class="email-text-main" style="margin:8px 0 8px 0; font-size:22px; font-weight:700; line-height:1.3; color:${BRAND_COLORS.midnightNavy};">
      ${escapeHtml(cfg.ownerHeading)}
    </h1>
    <p class="email-text-muted" style="margin:0 0 24px 0; font-size:14px; line-height:1.6; color:${BRAND_COLORS.slateGrey};">
      ${escapeHtml(cfg.ownerSubtitle)}
    </p>

    <!-- Structured Metadata Table -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" class="email-mist" style="background-color:${BRAND_COLORS.softMist}; border:1px solid ${BRAND_COLORS.borderLight}; margin-bottom:24px;">
      <tr>
        <td style="padding:16px 20px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td class="stack-col" width="140" style="padding:5px 0; font-size:12px; font-weight:600; color:${BRAND_COLORS.slateGrey}; vertical-align:top;">Sender</td>
              <td class="stack-col email-text-main" style="padding:5px 0; font-size:14px; font-weight:600; color:${BRAND_COLORS.midnightNavy};">${htmlName}</td>
            </tr>
            <tr>
              <td class="stack-col" width="140" style="padding:5px 0; font-size:12px; font-weight:600; color:${BRAND_COLORS.slateGrey}; vertical-align:top;">Email</td>
              <td class="stack-col" style="padding:5px 0; font-size:14px;">
                <a href="mailto:${encodeURIComponent(safeEmail)}" style="color:${BRAND_COLORS.royalBlue}; text-decoration:none;">${htmlEmail}</a>
              </td>
            </tr>
            ${
              safeCompany
                ? `<tr>
              <td class="stack-col" width="140" style="padding:5px 0; font-size:12px; font-weight:600; color:${BRAND_COLORS.slateGrey}; vertical-align:top;">Organization</td>
              <td class="stack-col email-text-main" style="padding:5px 0; font-size:14px; color:${BRAND_COLORS.textDark};">${htmlCompany}</td>
            </tr>`
                : ''
            }
            <tr>
              <td class="stack-col" width="140" style="padding:5px 0; font-size:12px; font-weight:600; color:${BRAND_COLORS.slateGrey}; vertical-align:top;">Category</td>
              <td class="stack-col email-text-main" style="padding:5px 0; font-size:14px; color:${BRAND_COLORS.textDark};">${escapeHtml(cfg.category)}</td>
            </tr>
            <tr>
              <td class="stack-col" width="140" style="padding:5px 0; font-size:12px; font-weight:600; color:${BRAND_COLORS.slateGrey}; vertical-align:top;">Submitted</td>
              <td class="stack-col email-text-muted" style="padding:5px 0; font-size:13px; color:${BRAND_COLORS.slateGrey};">${escapeHtml(timestamp)}</td>
            </tr>
            <tr>
              <td class="stack-col" width="140" style="padding:5px 0; font-size:12px; font-weight:600; color:${BRAND_COLORS.slateGrey}; vertical-align:top;">Subject</td>
              <td class="stack-col email-text-main" style="padding:5px 0; font-size:14px; font-weight:600; color:${BRAND_COLORS.midnightNavy};">${htmlSubject}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <!-- Message Body -->
    <div style="font-size:11px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:${BRAND_COLORS.slateGrey}; margin-bottom:8px;">
      Message
    </div>
    <div class="email-text-main" style="padding:18px 20px; border-left:2px solid ${cfg.accentColor}; background-color:${BRAND_COLORS.pureWhite}; border-top:1px solid ${BRAND_COLORS.borderLight}; border-right:1px solid ${BRAND_COLORS.borderLight}; border-bottom:1px solid ${BRAND_COLORS.borderLight}; font-size:14px; line-height:1.7; color:${BRAND_COLORS.textDark};">
      ${htmlMessage}
    </div>

    <!-- Primary CTA -->
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:28px;">
      <tr>
        <td style="background-color:${BRAND_COLORS.royalBlue};">
          <a href="${mailtoReply}" style="display:inline-block; padding:12px 24px; font-size:14px; font-weight:600; color:${BRAND_COLORS.pureWhite}; text-decoration:none;">
            Reply to ${htmlName}
          </a>
        </td>
      </tr>
    </table>
  `;

  const html = renderExecutiveLayout({
    preheader: `${cfg.category} from ${safeName}: ${safeSubject}`,
    accentColor: cfg.accentColor,
    bodyHtml,
    footerNote: `Portfolio inquiry notification delivered to Harsh Poshiya via ${VERIFIED_LINKS.website}`,
  });

  const text = [
    'HARSH POSHIYA — AI & Full Stack Developer',
    '========================================',
    `${cfg.ownerHeading} (${cfg.category})`,
    '',
    `Sender:       ${safeName}`,
    `Email:        ${safeEmail}`,
    safeCompany ? `Organization: ${safeCompany}` : null,
    `Category:     ${cfg.category}`,
    `Submitted:    ${timestamp}`,
    `Subject:      ${safeSubject}`,
    '',
    'Message:',
    '--------',
    input.message.trim(),
    '',
    `Reply directly to: ${safeEmail}`,
    `Portfolio: ${VERIFIED_LINKS.website}`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  return {
    subject: `[Harsh Poshiya | ${cfg.category}] ${safeSubject}`,
    html,
    text,
  };
}

/**
 * Template B: Executive Visitor Confirmation sent to the inquiry sender (when feature flag is enabled).
 */
export function renderVisitorConfirmationEmail(
  input: ContactEmailInput,
  submittedAtIso = new Date().toISOString()
): RenderedEmail {
  const cfg = CATEGORY_EMAIL_CONFIG[input.inquiryType];
  const safeName = stripHeaderNewlines(input.name);
  const safeSubject = formatSafeSubject(input.subject);
  const timestamp = formatSubmissionTimestamp(submittedAtIso);

  const htmlName = escapeHtml(safeName);
  const htmlSubject = escapeHtml(safeSubject);

  const bodyHtml = `
    <div style="font-size:11px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; color:${cfg.accentColor};">
      Inquiry Confirmation &middot; ${escapeHtml(cfg.category)}
    </div>
    <h1 class="email-text-main" style="margin:8px 0 16px 0; font-size:22px; font-weight:700; line-height:1.3; color:${BRAND_COLORS.midnightNavy};">
      ${escapeHtml(cfg.visitorHeading)}
    </h1>

    <p class="email-text-main" style="margin:0 0 14px 0; font-size:15px; line-height:1.65; color:${BRAND_COLORS.textDark};">
      Dear ${htmlName},
    </p>
    <p class="email-text-main" style="margin:0 0 14px 0; font-size:14px; line-height:1.7; color:${BRAND_COLORS.textDark};">
      ${escapeHtml(cfg.visitorAcknowledgment)}
    </p>
    <p class="email-text-muted" style="margin:0 0 24px 0; font-size:14px; line-height:1.7; color:${BRAND_COLORS.slateGrey};">
      ${escapeHtml(cfg.visitorNextStep)}
    </p>

    <!-- Summary Block (no private config or raw message echo) -->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" class="email-mist" style="background-color:${BRAND_COLORS.softMist}; border:1px solid ${BRAND_COLORS.borderLight}; margin-bottom:26px;">
      <tr>
        <td style="padding:16px 20px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td class="stack-col" width="140" style="padding:4px 0; font-size:12px; font-weight:600; color:${BRAND_COLORS.slateGrey};">Category</td>
              <td class="stack-col email-text-main" style="padding:4px 0; font-size:14px; color:${BRAND_COLORS.midnightNavy};">${escapeHtml(cfg.category)}</td>
            </tr>
            <tr>
              <td class="stack-col" width="140" style="padding:4px 0; font-size:12px; font-weight:600; color:${BRAND_COLORS.slateGrey};">Subject</td>
              <td class="stack-col email-text-main" style="padding:4px 0; font-size:14px; color:${BRAND_COLORS.textDark};">${htmlSubject}</td>
            </tr>
            <tr>
              <td class="stack-col" width="140" style="padding:4px 0; font-size:12px; font-weight:600; color:${BRAND_COLORS.slateGrey};">Status</td>
              <td class="stack-col" style="padding:4px 0; font-size:14px; font-weight:600; color:${BRAND_COLORS.royalBlue};">Received for Review</td>
            </tr>
            <tr>
              <td class="stack-col" width="140" style="padding:4px 0; font-size:12px; font-weight:600; color:${BRAND_COLORS.slateGrey};">Recorded</td>
              <td class="stack-col email-text-muted" style="padding:4px 0; font-size:13px; color:${BRAND_COLORS.slateGrey};">${escapeHtml(timestamp)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <!-- Portfolio CTA -->
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:28px;">
      <tr>
        <td style="background-color:${BRAND_COLORS.midnightNavy};">
          <a href="${VERIFIED_LINKS.website}" style="display:inline-block; padding:12px 24px; font-size:14px; font-weight:600; color:${BRAND_COLORS.pureWhite}; text-decoration:none;">
            Explore Portfolio
          </a>
        </td>
      </tr>
    </table>

    <!-- Full-Name Signature -->
    <div style="border-top:1px solid ${BRAND_COLORS.borderLight}; padding-top:18px;">
      <div class="email-text-main" style="font-size:14px; font-weight:700; color:${BRAND_COLORS.midnightNavy};">
        Harsh Poshiya
      </div>
      <div class="email-text-muted" style="margin-top:2px; font-size:12px; color:${BRAND_COLORS.slateGrey};">
        AI &amp; Full Stack Developer
      </div>
    </div>
  `;

  const html = renderExecutiveLayout({
    preheader: `Harsh Poshiya received your ${cfg.category.toLowerCase()} inquiry: ${safeSubject}`,
    accentColor: cfg.accentColor,
    bodyHtml,
    footerNote: `This automated confirmation was sent because an inquiry was submitted with this email address at ${VERIFIED_LINKS.website}.`,
  });

  const text = [
    'HARSH POSHIYA — AI & Full Stack Developer',
    '========================================',
    '',
    `Dear ${safeName},`,
    '',
    cfg.visitorAcknowledgment,
    '',
    cfg.visitorNextStep,
    '',
    'Inquiry Summary:',
    `- Category: ${cfg.category}`,
    `- Subject:  ${safeSubject}`,
    '- Status:   Received for Review',
    `- Recorded: ${timestamp}`,
    '',
    `Explore Portfolio: ${VERIFIED_LINKS.website}`,
    `LinkedIn: ${VERIFIED_LINKS.linkedin}`,
    `GitHub:   ${VERIFIED_LINKS.github}`,
    '',
    'Best regards,',
    'Harsh Poshiya',
    'AI & Full Stack Developer',
    'Building ideas into intelligent systems.',
  ].join('\n');

  return {
    subject: `Harsh Poshiya — ${cfg.visitorSubjectPrefix}`,
    html,
    text,
  };
}
