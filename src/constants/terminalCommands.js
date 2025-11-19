// Terminal command help text and constants

export const HELP_TEXT = [
  "Available commands:",
  "help           — show this help",
  "about          — short bio",
  "education      — diplomas & dates",
  "experience     — work history",
  "research       — thesis & publication",
  "projects       — project list",
  "skills         — technical skills",
  "certs          — certifications",
  "contact        — contact info",
  "clear          — clear terminal"
];

export const WELCOME_MESSAGE = "Welcome to the terminal portfolio. Type `help` to begin.";

export const COMMAND_NOT_FOUND = (cmd) => `Command not found: ${cmd}. Type \`help\`.`;