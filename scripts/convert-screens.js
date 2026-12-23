const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const SOURCE_ROOT = '/Users/amit/Downloads/stitch_praxis_learning_portal_login';
const OUT_DIR = path.join(__dirname, '..', 'src', 'screens');

const SCREENS = [
  ['praxis_sign_in', 'SignIn', 'Sign in — Praxis'],
  ['praxis_forgot_reset_password', 'ForgotResetPassword', 'Forgot & Reset Password — Praxis'],
  ['praxis_intern_dashboard', 'InternDashboard', 'Intern Dashboard — Praxis'],
  ['praxis_my_tasks', 'MyTasks', 'My Tasks — Praxis'],
  ['praxis_assignment_detail', 'AssignmentDetail', 'Assignment Detail — Praxis'],
  ['praxis_coding_workspace', 'CodingWorkspace', 'Coding Workspace — Praxis'],
  ['praxis_timeline', 'Timeline', 'Timeline — Praxis'],
  ['praxis_mentor_dashboard', 'MentorDashboard', 'Mentor Dashboard — Praxis'],
  ['praxis_create_assignment', 'CreateAssignment', 'Create Assignment — Praxis'],
  ['praxis_review_submission', 'ReviewSubmission', 'Review Submission — Praxis'],
  ['praxis_lesson', 'Lesson', 'Lesson — Praxis'],
  ['praxis_intern_onboarding_guide', 'InternOnboardingGuide', 'Intern Onboarding & Guide — Praxis'],
  ['praxis_intern_profile_settings', 'InternProfileSettings', 'Intern Profile & Settings — Praxis'],
  ['praxis_mentor_admin_profile_settings', 'MentorAdminProfileSettings', 'Mentor & Admin Profile & Settings — Praxis'],
  ['praxis_submission_history_certificates', 'SubmissionHistoryCertificates', 'Submission History & Certificates — Praxis'],
  ['praxis_resource_library', 'ResourceLibrary', 'Resource Library — Praxis'],
  ['praxis_admin_assignment_overview', 'AdminAssignmentOverview', 'Assignment Overview — Praxis'],
  ['praxis_notifications', 'Notifications', 'Notifications — Praxis'],
  ['praxis_submission_confirmation', 'SubmissionConfirmation', 'Submission Confirmation — Praxis'],
  ['praxis_feedback_result', 'FeedbackResult', 'Feedback & Result — Praxis'],
  ['praxis_my_progress', 'MyProgress', 'My Progress — Praxis'],
  ['praxis_all_assignments', 'AllAssignments', 'All Assignments — Praxis'],
  ['praxis_intern_details', 'InternDetails', 'Intern Details — Praxis'],
  ['praxis_groups_batches', 'GroupsBatches', 'Groups & Batches — Praxis'],
  ['praxis_reports_analytics', 'ReportsAnalytics', 'Reports & Analytics — Praxis'],
];

const ATTR_MAP = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  minlength: 'minLength',
  autocomplete: 'autoComplete',
  autofocus: 'autoFocus',
  autoplay: 'autoPlay',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  datetime: 'dateTime',
  enctype: 'encType',
  novalidate: 'noValidate',
  spellcheck: 'spellCheck',
  srcset: 'srcSet',
  crossorigin: 'crossOrigin',
  inputmode: 'inputMode',
  formnovalidate: 'formNoValidate',
  usemap: 'useMap',
  frameborder: 'frameBorder',
  allowfullscreen: 'allowFullScreen',
  charset: 'charSet',
  'http-equiv': 'httpEquiv',
  'accept-charset': 'acceptCharset',
  cellpadding: 'cellPadding',
  cellspacing: 'cellSpacing',
  contenteditable: 'contentEditable',
  viewbox: 'viewBox',
  preserveaspectratio: 'preserveAspectRatio',
  gradientunits: 'gradientUnits',
  gradienttransform: 'gradientTransform',
  clippathunits: 'clipPathUnits',
  patternunits: 'patternUnits',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stroke-miterlimit': 'strokeMiterlimit',
  'fill-opacity': 'fillOpacity',
  'fill-rule': 'fillRule',
  'clip-path': 'clipPath',
  'clip-rule': 'clipRule',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'font-size': 'fontSize',
  'font-family': 'fontFamily',
  'text-anchor': 'textAnchor',
  'dominant-baseline': 'dominantBaseline',
};

const SVG_TAGS = {
  lineargradient: 'linearGradient',
  radialgradient: 'radialGradient',
  clippath: 'clipPath',
  textpath: 'textPath',
  foreignobject: 'foreignObject',
};

const VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
  'circle',
  'path',
  'stop',
  'rect',
  'line',
  'polyline',
  'polygon',
  'ellipse',
  'use',
]);

const BOOLEAN_ATTRS = new Set([
  'disabled',
  'checked',
  'selected',
  'readOnly',
  'required',
  'multiple',
  'autoFocus',
  'hidden',
  'noValidate',
  'defaultChecked',
  'defaultSelected',
  'open',
  'loop',
  'muted',
  'controls',
  'playsInline',
  'allowFullScreen',
  'async',
  'defer',
  'reversed',
  'scoped',
  'seamless',
  'inert',
]);

function camelCaseStyle(prop) {
  if (prop.startsWith('--')) return prop;
  return prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function parseStyle(styleText) {
  const entries = styleText
    .split(';')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const idx = part.indexOf(':');
      if (idx === -1) return null;
      const key = camelCaseStyle(part.slice(0, idx).trim());
      const value = part.slice(idx + 1).trim();
      return [key, value];
    })
    .filter(Boolean);
  const body = entries
    .map(([key, value]) => `${JSON.stringify(key)}: ${JSON.stringify(value)}`)
    .join(', ');
  return `{{ ${body} }}`;
}

const TEMPLATE_MARK = '$OPEN';

function hasTemplateSyntax(value) {
  return String(value).includes('${');
}

function jsString(value) {
  return JSON.stringify(value);
}

function jsTemplateSafeString(value) {
  const text = String(value);
  if (!hasTemplateSyntax(text)) return jsString(text);
  return `restoreTemplateSyntax(${JSON.stringify(text.split('${').join(TEMPLATE_MARK))})`;
}

function jsxText(text) {
  if (!text) return '';
  if (
    /[{}<>]/.test(text) ||
    text.includes('\n') ||
    text.includes('\\') ||
    text.includes('/*') ||
    text.includes('<!--') ||
    text.includes('${') ||
    text.includes('//')
  ) {
    return `{${jsTemplateSafeString(text)}}`;
  }
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function convertAttrName(name, tagName) {
  if (ATTR_MAP[name]) return ATTR_MAP[name];
  if (name.startsWith('data-') || name.startsWith('aria-')) return name;
  if (name.includes('-')) {
    return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  }
  return name;
}

function rewriteSrc(value) {
  if (value === 'images/image_1.png') return '/images/onboarding.png';
  if (value.startsWith('data:image/png;base64,')) {
    const outPath = path.join(__dirname, '..', 'public', 'images', 'onboarding-spotlight.png');
    if (!fs.existsSync(outPath)) {
      const base64 = value.slice('data:image/png;base64,'.length);
      fs.writeFileSync(outPath, Buffer.from(base64, 'base64'));
    }
    return '/images/onboarding-spotlight.png';
  }
  return value;
}

function serializeNode(node, indent) {
  const pad = '  '.repeat(indent);

  if (node.nodeType === 3) {
    return jsxText(node.nodeValue);
  }

  if (node.nodeType === 8) {
    const comment = node.nodeValue.replace(/\*\//g, '* /');
    return `${pad}{/* ${comment.trim()} */}`;
  }

  if (node.nodeType !== 1) return '';

  const rawTag = node.tagName.toLowerCase();
  if (rawTag === 'script' || rawTag === 'style') return '';

  const tag = SVG_TAGS[rawTag] || rawTag;
  const attrs = [];

  for (const attr of Array.from(node.attributes)) {
    let name = attr.name.toLowerCase();
    let value = attr.value;

    if (name === 'class') {
      value = value.replaceAll('min-h-[1024px]', 'min-h-screen');
    }
    if (name === 'src') {
      value = rewriteSrc(value);
    }

    const jsxName = convertAttrName(name, tag);

    if (tag === 'input' || tag === 'textarea' || tag === 'select') {
      if (jsxName === 'value') {
        attrs.push(`defaultValue={${jsTemplateSafeString(value)}}`);
        continue;
      }
      if (jsxName === 'checked') {
        attrs.push('defaultChecked');
        continue;
      }
    }

    if (jsxName === 'spellCheck' || jsxName === 'contentEditable') {
      attrs.push(`${jsxName}={${value !== 'false'}}`);
      continue;
    }

    if (jsxName === 'style') {
      attrs.push(`style=${parseStyle(value)}`);
      continue;
    }

    if (BOOLEAN_ATTRS.has(jsxName) && (value === '' || value === name || value === jsxName || value === 'true')) {
      attrs.push(jsxName);
      continue;
    }

    if (hasTemplateSyntax(value)) {
      attrs.push(`${jsxName}={${jsTemplateSafeString(value)}}`);
    } else {
      attrs.push(`${jsxName}=${jsString(value)}`);
    }
  }

  if (rawTag === 'textarea') {
    attrs.push(`defaultValue={${jsTemplateSafeString(node.textContent)}}`);
    const attrText = attrs.length ? ` ${attrs.join(' ')}` : '';
    return `${pad}<textarea${attrText} />`;
  }

  const children = Array.from(node.childNodes)
    .map((child) => serializeNode(child, indent + 1))
    .filter((chunk) => chunk !== '');

  const attrText = attrs.length ? ` ${attrs.join(' ')}` : '';
  const isVoid = VOID_TAGS.has(rawTag) && children.length === 0;

  if (isVoid) {
    return `${pad}<${tag}${attrText} />`;
  }

  if (children.length === 0) {
    return `${pad}<${tag}${attrText}></${tag}>`;
  }

  const onlyText = children.length === 1 && node.childNodes.length === 1 && node.childNodes[0].nodeType === 3;
  if (onlyText) {
    return `${pad}<${tag}${attrText}>${children[0].trim()}</${tag}>`;
  }

  return `${pad}<${tag}${attrText}>\n${children.join('\n')}\n${pad}</${tag}>`;
}

function extractScript(html) {
  const matches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  if (!matches.length) return '';
  return matches.map((m) => m[1].trim()).join('\n');
}

function convertFile(folder, componentName, title) {
  const htmlPath = path.join(SOURCE_ROOT, folder, 'code.html');
  const html = fs.readFileSync(htmlPath, 'utf8');
  const script = extractScript(html);
  const dom = new JSDOM(html);
  const body = dom.window.document.body;
  const aside = body.querySelector('aside[aria-label="Primary navigation"]');
  if (aside) {
    const rail = Array.from(aside.children).find((child) =>
      child.querySelector?.('nav[aria-label="Quick sections"]')
    );
    if (rail) rail.remove();
    aside.classList.add('praxis-side-nav');
    aside.className = aside.className.replace('w-[304px]', 'w-[280px]');
  }
  const children = Array.from(body.childNodes)
    .map((node) => serializeNode(node, 3))
    .filter(Boolean)
    .join('\n');

  const needsRestore =
    hasTemplateSyntax(script) ||
    hasTemplateSyntax(html);
  const scriptLiteral = script ? jsTemplateSafeString(script) : 'null';
  const restoreImport = needsRestore
    ? "import { restoreTemplateSyntax } from '../lib/restoreTemplateSyntax';\n"
    : '';
  const source = `${restoreImport}import Screen from '../components/Screen';

const SCRIPT = ${scriptLiteral};

export default function ${componentName}() {
  return (
    <Screen title=${JSON.stringify(title)} script={SCRIPT}>
${children}
    </Screen>
  );
}
`;

  fs.writeFileSync(path.join(OUT_DIR, `${componentName}.js`), source);
  console.log(`converted ${componentName}`);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
for (const screen of SCREENS) {
  convertFile(...screen);
}
