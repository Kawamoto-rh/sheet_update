import { Trigger } from "deno-slack-api/types.ts";
import { UpdateSheetWorkflow } from "../workflows/update_sheet.ts";

const trigger: Trigger<typeof UpdateSheetWorkflow.definition> = {
  type: "shortcut",
  name: "Update Project Status",
  description: "Start the workflow to update google sheet",
  workflow: "#/workflows/update_sheet_workflow",
  inputs: {
    interactivity: { value: "{{data.interactivity}}" },
    user_id: { value: "{{data.user_id}}" },
  },
};

export default trigger;