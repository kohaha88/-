# progress_sub.md
基準 f036b0be6cf6dce7476baabadcba56c249824259
別班: Phase 1 共通仕様の確認待ち。担当 npc_lifecycle.js / npc_events.js / test_npc.html。Phase 2開始は責任者承認後。
未実装・未試験。index.html変更なし。

## Phase 1補完 / Phase 2
基準index blob ea51fd17793e424a497550acbc335427126e7511 照合。begin52の年度卒業ブロックとbegin51の年度進級・入学ブロックのみを本部統合時に置換し、begin51位置で lifecycle091() を呼ぶ。他の週次処理は保持。新規人生の初期化時に lifecycle091() を呼ぶこと。旧セーブ境界の不明状態は再実行しない保守的移行。NPC ID・関係・履歴保持、卒業理由で alumni091 抽出。新入生3人は旧仕様踏襲。club API は本部実装に依存。npc_lifecycle.js と test_npc.html を専用ブランチに追加。試験fixtureは作成済みだが未実行。API失敗時の復旧、年度境界旧セーブ、cohort/sync60統合検証は未完。イベント20件はPhase 3。index変更なし。Phase 2暫定実装、完了判定保留。
