# β0.9.1 先輩と後輩 — 共通仕様 v1
基準 commit: f036b0be6cf6dce7476baabadcba56c249824259
基準 index blob: ea51fd17793e424a497550acbc335427126e7511
登録2087 → 2132（本部25、別班20）。Phase 1は設計のみ。
## 現行調査
club61 は呼出時に不足8人まで既存生徒を自動加入させる。member61 は year と eligible51 で選別。clubData888 は既存能力・大会履歴を保持。npc51 は year/classNo/npc を補完。begin51 は52/104週に進級、begin52 は先に3年生を卒業扱いにする。既存年度更新を置換/接続し、二重進級禁止。school082 の cohort 更新、sync60 のクラス補充と整合させる。eligible51 は alive/departed を参照。people のIDは保持、削除・再採番禁止。
## 責任境界
本部: club_system.js, club_events.js, test_club.html。部員生成、異学年、名簿、役職、実力、関係、既存部活動接続。別班: npc_lifecycle.js, npc_events.js, test_npc.html。進級、卒業、入学、代替わり、卒業後交流。別班は index.html を変更しない。本部のみ統合・公開。
## 接続契約（Phase 2実装予定）
既存 a.id, a.year, a.classNo, a.npc.club, a.departed, a.alive を正本とする。追加 a.npc091={entryWeek,graduatedWeek,career,clubHistory}、p.lifecycle091={lastAcademicYear}、c.roster091={membersById,lastReconcileWeek}。既存値を上書き初期化しない。部員追加情報はIDキーで保持。
本部API案 clubJoin091(personId,clubName), clubLeave091(personId,reason), clubReconcile091(), clubElect091(clubName)。別班API案 lifecycle091(), alumni091()。別班は年度更新後に本部APIを呼ぶ。単独試験では明示的stubを使用し統合時除去。関数の戻り値は成功boolean（reconcileは件数、alumniは人物配列）。年度処理は52/104週で一度のみ、旧セーブ移行で過去年を再実行しない。既存卒業状態と履歴保持、現役抽選から除外。既存役職選出条件は本部、実行契機は別班。引退と卒業は別状態。
## イベント
register734 に渡すID: 091:club:<slug> / 091:npc:<slug>、実IDは v734: 接頭辞付き。既存ID保持。全45件は個別条件、重み、クールダウン、自然な文章。週間最大10件。固定年度処理は抽選外、イベント描写は上限内。
## 工程
P2 両班主要機能、P3 追加機能と25/20イベント・個別試験、P4 本部統合、P5 最終監査・10件試走・公開。各フェーズ承認待ち。旧セーブ、20倍速、スキップ、縦画面、容量、実ブラウザ、全新規イベント接続を監査。未実施は明記。CodeRabbit/SonarQubeは利用可能時のみ。
