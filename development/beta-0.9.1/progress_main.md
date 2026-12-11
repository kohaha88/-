# progress_main.md
基準 f036b0be6cf6dce7476baabadcba56c249824259
本部: Phase 1 ソース調査・共通仕様確定。Phase 2承認待ち。担当 club_system.js / club_events.js / test_club.html。
未実装・未試験。index.html変更なし。

## Phase 2
実装: club_system.js と開発 index.html（blob 7dd4f312bd15bb9c93dcc318f43822de3687f904）。club61 の毎回8人補充を置換。初回のみ異学年補完、ID別永続名簿、役職・実力・尊敬・親密表示、共通4 API。模擬DOMで5件、全件3学年・20回呼出安定・卒業者除外・履歴保持・2087件維持。構文合格。未検証: 実ブラウザ、旧セーブ、年間通し、役職と既存主人公役職の競合、別班接続。test_club.html 未作成。Phase 3でイベント25件と追加検証。main/別班変更なし。承認待ち。

## Phase 3
club_events.js 25件を開発indexへ登録。2112件、ID重複0、構文合格。模擬DOMの10初期化で19種の条件成立・直接実行、追加の条件設定試験で25/25成立・直接実行。監査 club_phase3_audit.json。自然抽選・3年間試走・実ブラウザ・旧セーブ・test_club.html は未実施。別班統合前。Phase 4承認待ち。

## Phase 4
本部統合済。2132件、重複0、模擬10人生、年度20回正常、別班20件条件設定直接実行、旧項目欠落模擬移行1件。実ブラウザ、実旧セーブ、年度境界旧セーブ、API失敗復旧、自然抽選全件、役職競合は未完。main未変更。Phase 5承認待ち。
