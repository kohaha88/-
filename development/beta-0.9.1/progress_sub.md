# progress_sub.md
基準 f036b0be6cf6dce7476baabadcba56c249824259
別班: Phase 1 共通仕様の確認待ち。担当 npc_lifecycle.js / npc_events.js / test_npc.html。Phase 2開始は責任者承認後。
未実装・未試験。index.html変更なし。

## Phase 1補完 / Phase 2
基準index blob ea51fd17793e424a497550acbc335427126e7511 照合。begin52の年度卒業ブロックとbegin51の年度進級・入学ブロックのみを本部統合時に置換し、begin51位置で lifecycle091() を呼ぶ。他の週次処理は保持。新規人生の初期化時に lifecycle091() を呼ぶこと。旧セーブ境界の不明状態は再実行しない保守的移行。NPC ID・関係・履歴保持、卒業理由で alumni091 抽出。新入生3人は旧仕様踏襲。club API は本部実装に依存。npc_lifecycle.js と test_npc.html を専用ブランチに追加。試験fixtureは作成済みだが未実行。API失敗時の復旧、年度境界旧セーブ、cohort/sync60統合検証は未完。イベント20件はPhase 3。index変更なし。Phase 2暫定実装、完了判定保留。

## Phase 3
本部 club_system.js を dev-0.9.1-club から読み取り、4 APIの署名一致を確認。clubElect091 は主人公の現役部のみ成功する仕様。clubJoin091 は内部で再調整を行うため年度途中の再調整・部員生成の影響をP4で検証すること。npc_events.js に20件登録、ID重複なし、重み・cool正値を取得済みソースから検査。卒業生は生存・卒業理由・既知関係で限定、部活交流は履歴参照。index blob変更なし。実行試験は未実施、fixtureのみ。Phase 3コード作成済み、完了判定保留。統合時は既存 major/index712 のキー確認、年度境界・旧セーブ・APIエラー復旧・全イベント発火試験を要する。

## Phase 4
本部統合済。2132件、重複0、模擬10人生、年度20回正常、別班20件条件設定直接実行、旧項目欠落模擬移行1件。実ブラウザ、実旧セーブ、年度境界旧セーブ、API失敗復旧、自然抽選全件、役職競合は未完。main未変更。Phase 5承認待ち。
