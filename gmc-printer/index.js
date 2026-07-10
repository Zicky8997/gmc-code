const PrinterQueue = require("./printerQueue");

function runDemo() {
  const printerQueue = new PrinterQueue();

  console.log("=== Printer Queue Simulation (FIFO) ===");

  printerQueue.addJob("Alice - Monthly report", 12);
  printerQueue.addJob("Bob - Contract", 4);
  printerQueue.addJob("Charlie - Presentation", 18);
  printerQueue.addJob("Diana - Invoice batch", 7);

  console.log("\nQueue after adding jobs:");
  printerQueue.printQueue();

  console.log("\nProcessing two jobs:");
  printerQueue.processJob();
  printerQueue.processJob();

  console.log("\nQueue after processing two jobs:");
  printerQueue.printQueue();

  const next = printerQueue.nextJob();
  if (next) {
    console.log(`\nNext job in queue: ${next.name} (${next.pages} pages)`);
  }

  console.log("\nProcessing remaining jobs:");
  while (!printerQueue.isEmpty()) {
    printerQueue.processJob();
  }

  console.log("\nFinal queue state:");
  printerQueue.printQueue();
}

runDemo();
