export const slug = (tag: string) =>
  tag
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replaceAll(" ", "-");
