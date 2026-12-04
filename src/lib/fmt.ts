// Turns the little formatting marks used in "Edit my site" into HTML:
//   *word*      -> pink text
//   ==words==   -> yellow highlighter
export function fmt(text = '') {
  const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return esc
    .replace(/==([^=]+)==/g, '<span class="hl">$1</span>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}
