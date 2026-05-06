export function greet(name = "WSL") {
  return `hello from ${name}`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(greet("Ubuntu"));
}
