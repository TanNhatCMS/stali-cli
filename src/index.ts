import { Command } from "commander";
import React from "react";
import { render } from "ink";
import Table from "cli-table3";
import chalk from "chalk";
import { Wizard } from "./ui/Wizard";
import { resetStaliConfig } from "./services/config";
import { FALLBACK_MODELS_DATA } from "./constants/fallbackModels";
import { formatPricingSummary, formatTokens } from "./utils/format";

const program = new Command();

program
  .name("stali")
  .description("Interactive CLI tool and configuration manager for Stali API (https://api.stali.vn)")
  .version("1.0.0")
  .option("-k, --key <token>", "Stali API Token để xác thực trực tiếp")
  .option("-m, --models", "Xem nhanh danh sách và bảng giá model")
  .option("-r, --reset", "Xóa token đã lưu trong ~/.stali/config.json để đăng nhập lại")
  .option("--logout", "Đăng xuất / xóa token đã lưu")
  .action(async (options) => {
    // 1. Check if reset/logout flag passed
    if (options.reset) {
      await resetStaliConfig();
      console.log(chalk.green("✅ Đã xóa token đã lưu trong ~/.stali/config.json thành công."));
      process.exit(0);
    }

    // 2. Check if models list table flag passed
    if (options.models) {
      const table = new Table({
        head: [
          chalk.cyan("Tên Model"),
          chalk.cyan("Mã Model (ID)"),
          chalk.yellow("Giá Token / Lượt"),
          chalk.magenta("Context"),
          chalk.green("Giao thức"),
        ],
      });

      FALLBACK_MODELS_DATA.data.forEach((m) => {
        table.push([
          chalk.white(m.display_name),
          chalk.gray(m.id),
          chalk.yellow(formatPricingSummary(m.billing_unit, m.pricing)),
          chalk.magenta(formatTokens(m.context_window)),
          chalk.green(m.supported_endpoint_types.join(", ")),
        ]);
      });

      console.log(chalk.bold.magenta("\n📊 BẢNG GIÁ MODEL STALI API (https://api.stali.vn/v1/models):\n"));
      console.log(table.toString());
      console.log(chalk.gray("\n💡 Chạy 'stali' để mở giao diện tương tác cài đặt cho Claude Code / Codex CLI.\n"));
      process.exit(0);
    }

    // 3. Render Interactive React Ink Wizard
    render(React.createElement(Wizard, { initialKey: options.key }));
  });

program
  .command("ls")
  .description("Xem nhanh bảng giá model (tương đương stali --models)")
  .action(() => {
    const table = new Table({
      head: [
        chalk.cyan("Tên Model"),
        chalk.cyan("Mã Model (ID)"),
        chalk.yellow("Giá Token / Lượt"),
        chalk.magenta("Context"),
        chalk.green("Giao thức"),
      ],
    });

    FALLBACK_MODELS_DATA.data.forEach((m) => {
      table.push([
        chalk.white(m.display_name),
        chalk.gray(m.id),
        chalk.yellow(formatPricingSummary(m.billing_unit, m.pricing)),
        chalk.magenta(formatTokens(m.context_window)),
        chalk.green(m.supported_endpoint_types.join(", ")),
      ]);
    });

    console.log(chalk.bold.magenta("\n📊 BẢNG GIÁ MODEL STALI API (https://api.stali.vn/v1/models):\n"));
    console.log(table.toString());
    process.exit(0);
  });

program.parse(process.argv);
