import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const plugin = {
  name: "plugin-system",
  version: "0.1.0",
  install(cli: Command) {
    let toolsCmd = cli.commands.find(cmd => cmd.name() === "tools");
    if (!toolsCmd) toolsCmd = cli.command("tools");

    let cmd = toolsCmd.commands.find(cmd => cmd.name() === "plugin-system");
    if (!cmd) cmd = toolsCmd.command("plugin-system");

    registerCommands(cmd, { prefix: "", plugin: "plugin-system" });
  },
};

export default plugin;
