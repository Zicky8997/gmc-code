const Queue = require("./queue");

class PrinterQueue {
  constructor() {
    this.jobs = new Queue();
  }

  addJob(name, pages) {
    if (typeof name !== "string" || !name.trim()) {
      throw new Error("Job name must be a non-empty string.");
    }

    if (!Number.isInteger(pages) || pages <= 0) {
      throw new Error("Pages must be a positive integer.");
    }

    const job = {
      name: name.trim(),
      pages,
    };

    this.jobs.enqueue(job);
    console.log(`Added job: ${job.name} (${job.pages} pages)`);
  }

  processJob() {
    if (this.jobs.isEmpty()) {
      console.log("No jobs to process.");
      return null;
    }

    const job = this.jobs.dequeue();
    console.log(`Processing job: ${job.name} (${job.pages} pages)`);
    return job;
  }

  printQueue() {
    if (this.jobs.isEmpty()) {
      console.log("Queue is empty.");
      return;
    }

    console.log("Current queue:");
    this.jobs.toArray().forEach((job, index) => {
      console.log(`${index + 1}. ${job.name} - ${job.pages} pages`);
    });
  }

  nextJob() {
    return this.jobs.peek();
  }

  isEmpty() {
    return this.jobs.isEmpty();
  }
}

module.exports = PrinterQueue;
