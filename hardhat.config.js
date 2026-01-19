import { defineConfig } from "hardhat/config";
// 1. Import the plugin object
import hardhatIgnition from "@nomicfoundation/hardhat-ignition";

export default defineConfig({
  solidity: "0.8.28",
  // 2. Pass the object variable itself, NOT a string in quotes
  plugins: [
    hardhatIgnition 
  ]
});