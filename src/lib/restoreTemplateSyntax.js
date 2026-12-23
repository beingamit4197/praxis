const TEMPLATE_MARK = '$OPEN';

export function restoreTemplateSyntax(value) {
  return String(value).split(TEMPLATE_MARK).join('${');
}
