import { escapeHtml } from '@/lib/email/sanitize';

export const BRAND_COLORS = {
  midnightNavy: '#14243B',
  royalBlue: '#244C9B',
  pureWhite: '#FFFFFF',
  softMist: '#F5F7FA',
  slateGrey: '#64748B',
  borderLight: '#E2E8F0',
  textDark: '#0F172A',
} as const;

export const VERIFIED_LINKS = {
  website: 'https://www.harshposhiya.tech/',
  linkedin: 'https://www.linkedin.com/in/harshposhiya',
  github: 'https://github.com/poshiyaharsh',
} as const;

interface ExecutiveLayoutOptions {
  preheader: string;
  accentColor: string;
  bodyHtml: string;
  footerNote: string;
}

/**
 * Wrap email body in a responsive 600px table-based Executive Editorial layout.
 * Uses inline CSS only, email-safe typography, and dark-mode color-scheme hints.
 */
export function renderExecutiveLayout({
  preheader,
  accentColor,
  bodyHtml,
  footerNote,
}: ExecutiveLayoutOptions): string {
  const safePreheader = escapeHtml(preheader);
  const safeFooterNote = escapeHtml(footerNote);

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="color-scheme" content="light dark" />
  <meta name="supported-color-schemes" content="light dark" />
  <title>Harsh Poshiya</title>
  <style>
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; }
      .email-pad { padding-left: 20px !important; padding-right: 20px !important; }
      .stack-col { display: block !important; width: 100% !important; padding-bottom: 10px !important; }
    }
    @media (prefers-color-scheme: dark) {
      body, .email-bg { background-color: #0B1220 !important; }
      .email-card { background-color: #111A2C !important; border-color: #24324B !important; }
      .email-mist { background-color: #162238 !important; border-color: #24324B !important; }
      .email-text-main { color: #F8FAFC !important; }
      .email-text-muted { color: #94A3B8 !important; }
    }
  </style>
</head>
<body class="email-bg" style="margin:0; padding:0; background-color:${BRAND_COLORS.softMist}; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:${BRAND_COLORS.textDark}; -webkit-font-smoothing:antialiased;">
  <!-- Preheader -->
  <div style="display:none; font-size:1px; color:${BRAND_COLORS.softMist}; line-height:1px; max-height:0px; max-width:0px; opacity:0; overflow:hidden;">
    ${safePreheader}
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" class="email-bg" style="background-color:${BRAND_COLORS.softMist}; padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" class="email-container email-card" style="width:600px; max-width:600px; background-color:${BRAND_COLORS.pureWhite}; border:1px solid ${BRAND_COLORS.borderLight}; border-top:3px solid ${accentColor};">
          <!-- Brand Header: Full Name Wordmark Only -->
          <tr>
            <td class="email-pad" style="padding:32px 36px 24px 36px; border-bottom:1px solid ${BRAND_COLORS.borderLight};">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td valign="bottom">
                    <div class="email-text-main" style="font-size:22px; font-weight:700; letter-spacing:-0.02em; color:${BRAND_COLORS.midnightNavy}; line-height:1.2;">
                      Harsh Poshiya
                    </div>
                    <div class="email-text-muted" style="margin-top:4px; font-size:12px; font-weight:500; letter-spacing:0.04em; text-transform:uppercase; color:${BRAND_COLORS.slateGrey};">
                      AI &amp; Full Stack Developer
                    </div>
                  </td>
                  <td align="right" valign="bottom">
                    <a href="${VERIFIED_LINKS.website}" style="font-size:12px; color:${BRAND_COLORS.royalBlue}; text-decoration:none; font-weight:500;">
                      harshposhiya.tech
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td class="email-pad" style="padding:32px 36px;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Executive Footer -->
          <tr>
            <td class="email-pad email-mist" style="padding:24px 36px; background-color:${BRAND_COLORS.softMist}; border-top:1px solid ${BRAND_COLORS.borderLight};">
              <div class="email-text-main" style="font-size:13px; font-weight:600; color:${BRAND_COLORS.midnightNavy};">
                Harsh Poshiya
              </div>
              <div class="email-text-muted" style="margin-top:2px; font-size:12px; color:${BRAND_COLORS.slateGrey};">
                Building ideas into intelligent systems.
              </div>
              <div style="margin-top:10px; font-size:12px; color:${BRAND_COLORS.slateGrey};">
                <a href="${VERIFIED_LINKS.website}" style="color:${BRAND_COLORS.royalBlue}; text-decoration:none;">Website</a>
                &nbsp;&middot;&nbsp;
                <a href="${VERIFIED_LINKS.linkedin}" style="color:${BRAND_COLORS.royalBlue}; text-decoration:none;">LinkedIn</a>
                &nbsp;&middot;&nbsp;
                <a href="${VERIFIED_LINKS.github}" style="color:${BRAND_COLORS.royalBlue}; text-decoration:none;">GitHub</a>
              </div>
              <div class="email-text-muted" style="margin-top:12px; font-size:11px; color:${BRAND_COLORS.slateGrey}; line-height:1.5;">
                ${safeFooterNote}
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
