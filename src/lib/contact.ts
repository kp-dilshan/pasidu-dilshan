export function contactDraft(email: string, name: string, replyTo: string, message: string) {
  const subject = encodeURIComponent('Portfolio inquiry');
  const body = encodeURIComponent(`Name: ${name}\nReply email: ${replyTo}\n\n${message}`);
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
