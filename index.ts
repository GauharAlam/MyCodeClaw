#!/usr/bin/env bun

import { Command } from "commander";

const program = new Command();

program
  .name("myopenclaw")
  .description("MyOpenClaw build tool")
  .version("1.0.0");


program
  .command("wakeup")
  .description("Show the banner and build and pick cli or telegram mode")
  .action(() => {
    console.log("Building the project...");
    // Add your build logic here
  });

await program.parseAsync(process.argv);
