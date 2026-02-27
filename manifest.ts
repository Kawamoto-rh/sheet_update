import { Manifest } from "deno-slack-sdk/mod.ts";
import { UpdateSheetWorkflow } from "./workflows/update_sheet.ts";

export default Manifest({
  name: "Sheet Update App",
  description: "プロジェクトのステータスを更新するアプリ",
  icon: "assets/default_new_app_icon.png",
  workflows: [UpdateSheetWorkflow],
  outgoingDomains: [],
  botScopes: [
    "commands",
    "chat:write",
    "chat:write.public",
  ],
});