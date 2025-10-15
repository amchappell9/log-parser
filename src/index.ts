/**
 * A simple hello world function
 * @param name - The name to greet (optional)
 * @returns A greeting message
 */
function helloWorld(name?: string): string {
  if (name) {
    return `Hello, ${name}!`;
  }
  return "Hello, World!";
}

/**
 * Main function to demonstrate the hello world method
 */
function main(): void {
  // Call hello world without a name
  console.log(helloWorld());

  // Call hello world with a name
  console.log(helloWorld("TypeScript"));

  // Example with different names
  const names = ["Alice", "Bob", "Charlie"];
  names.forEach((name) => {
    console.log(helloWorld(name));
  });
}

// Execute the main function
main();
