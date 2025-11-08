# 🧰 MCP Taroshrao Toolkit

A custom Model Context Protocol (MCP) server built by Tarosh Rao to help AI agents log timestamped messages into files. This server exposes a CLI tool that enables safe file operations inside a sandboxed workspace.

## 🚀 Features

- `log_timestamped_message`: Logs a message with the current timestamp into a specified file.
- Workspace isolation: All operations are restricted to a local `workspace` folder for safety.
- CLI executable via `npx` or direct command line.

## 📦 Installation

You can run the tool directly using:

```bash
npx mcp-taroshrao-toolkit
