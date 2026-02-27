import { DefineWorkflow, Schema } from "deno-slack-sdk/mod.ts";
import { Connectors } from "deno-slack-hub/mod.ts";

// ワークフローの定義
export const UpdateSheetWorkflow = DefineWorkflow({
  callback_id: "update_sheet_workflow",
  title: "Update Project Status",
  description: "Update a row in Google Sheets",
  input_parameters: {
    properties: {
      interactivity: { type: Schema.slack.types.interactivity },
      user_id: { type: Schema.slack.types.user_id },
    },
    required: ["interactivity", "user_id"],
  },
});

// ステップ1: フォームを開いて入力を受け取る
const formData = UpdateSheetWorkflow.addStep(
  Schema.slack.functions.OpenForm,
  {
    title: "ステータス更新",
    interactivity: UpdateSheetWorkflow.inputs.interactivity,
    submit_label: "更新",
    fields: {
      elements: [
        {
          name: "project_id",
          title: "プロジェクトID",
          type: Schema.types.string,
        },
        {
          name: "new_status",
          title: "新しいステータス",
          type: Schema.types.string,
          enum: ["未着手", "進行中", "完了"], // ドロップダウン形式
        },
      ],
      required: ["project_id", "new_status"],
    },
  },
);

// ステップ2: Googleスプレッドシートを更新 (Connectorを使用)
UpdateSheetWorkflow.addStep(
  Connectors.GoogleSheets.functions.UpdateSpreadsheetRow,
  {
    // 認証: 実行ユーザーのアカウントを使用する設定
    google_access_token: {
      credential_source: "END_USER",
    },
    // 固定値（スプレッドシートIDとシート名）
    spreadsheet_id: "1tH3XbW9is9tVsodz131pirs25XTEO_IIU-JtUBfNilk", // ※実際のIDに書き換えてください
    sheet_title: "シート1",
    
    // 検索設定: A列(ProjectID)の中から、フォームで入力されたIDを探す
    column_name: "ProjectID", 
    cell_value: formData.outputs.fields.project_id,

    // 更新設定: C列("2")を新しいステータスに書き換える
    updated_values: {
      "2": formData.outputs.fields.new_status,
    },
  },
);

// ステップ3: 完了メッセージをユーザーに送信
UpdateSheetWorkflow.addStep(Schema.slack.functions.SendDm, {
  user_id: UpdateSheetWorkflow.inputs.user_id, // ← SendDmならユーザーIDを受け取れます
  message: `プロジェクトID: ${formData.outputs.fields.project_id} のステータスを更新しました！`,
});