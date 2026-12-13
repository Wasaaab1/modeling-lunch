# Modeling Lunch website

Marketing Modeling & Analytics Brownbag Seminar, Korea University Business School.

## Where the schedule lives
- The schedule is the **ML Admin (26-2 정리본)** Google Sheet. One tab per season, named like `26-2`, `27-1`: `1` Spring, `S` Summer, `2` Fall, `W` Winter (e.g. `26-W` = the winter after 2026 Fall). The latest tab is the current season.
- Row 1 of every season tab: Date, Start, End, Presenter, Topic, Main reading, Other readings, Session URL, End DateTime.
- Leave **Topic** empty for a paper session; fill it for a topic session (e.g. an open discussion).
- An Apps Script web app attached to that sheet serves all season tabs as JSON. Put its `/exec` URL in `data.js` as `CONFIG.dataUrl`.
- `SEASONS` in `data.js` is a backup copy shown only if the web app can't be reached.

## New semester
1. In the sheet, right-click the last season tab → Duplicate. Rename the copy, e.g. `27-1`.
2. In the copy, select A2:H (not whole rows) and press Delete to clear the old sessions, then enter the new ones. Do not delete rows: the format check, date/time rules and row-1 protection live on those cells and are copied with the tab.
3. Nothing to change on GitHub. The site shows the newest tab as "This season".

## 수정 방법
- 일정은 시트에서 고칩니다. 시즌마다 탭 하나, 1행 제목 줄은 그대로 둡니다.
- 탭 이름 → 사이트 이름: `26-1` 2026 Spring, `26-S` 2026 Summer, `26-2` 2026 Fall, `26-W` 2026 Winter(2026 가을 다음 겨울). 가장 늦은 시즌 탭이 "이번 시즌"이 되고 나머지는 Past seasons로 갑니다. 이 형식이 아닌 탭은 사이트가 무시합니다.
- 논문 중심 회차는 Topic 칸을 비우고, 주제 중심 회차(Open Discussion 등)는 Topic 칸을 채웁니다.
- 새 학기: 지난 탭을 **복사**해 이름을 바꾸고(예: `27-1`), A2:H 범위만 선택해 Delete 키로 내용을 지운 뒤 새 회차를 넣습니다. 행 삭제는 하지 않습니다(서지 형식 검사·날짜/시간 규칙·1행 보호가 그 칸들에 걸려 있고, 탭을 복사하면 함께 복사됩니다). GitHub는 건드리지 않아도 됩니다.
- Reading 칸이 **연한 빨강**이면 INFORMS 형식이 아니라는 뜻입니다. 사이트는 그 서지를 저자/제목/저널로 나누지 못하고 한 덩어리로 보여 줍니다. 형식: `Kim J, Allenby GM, Rossi PE (2002) Title. Marketing Sci. 21(3):229–250.` (한 칸에 여러 편이면 줄바꿈으로 구분)
- 글꼴·사진·About 문구는 `index.html`, 로고·배너 그림은 `assets/`에 있습니다.
- 카톡 링크 미리보기: `index.html` 위쪽의 `YOUR-ID` 두 곳을 GitHub 아이디로 바꿉니다. 미리보기 그림은 `assets/og-image.jpg`(1200×630), 탭 아이콘은 `assets/favicon-*.png`, `assets/apple-touch-icon.png`입니다.

## Search, saved data and security
- **Search:** Past seasons ▾ → *Search all sessions* (`#/search`). Searches leader, topic, readings and dates across every season; links such as `#/search?q=bayesian&leader=Youngjoon%20Yoon` can be shared.
- **Saved data:** each browser keeps the last schedule it received (`localStorage`, key `ml-cache-v1`) and shows it at once on the next visit, then swaps in the sheet's newest data. If the sheet can't be reached, the saved copy stays on screen.
- **Security:** a Content-Security-Policy in `index.html` lets the page run only its own script, load fonts only from jsDelivr (checked by hash), and fetch data only from Google Apps Script. Every value from the sheet is shown as text, and only `https://` links are made clickable. Apps Script sends only the listed columns and K-column info rows.
- If you ever edit the `<script>` block inside `index.html`, its hash in the Content-Security-Policy must be updated, or the page will stop working. Ask Claude to do it, or change `data.js` instead (data.js is not affected).

## 검색·저장·보안 (한국어)
- 검색: Past seasons ▾ 맨 아래 *Search all sessions*. 모든 시즌의 발표자·주제·논문·날짜를 찾습니다.
- 저장: 브라우저가 마지막으로 받은 일정을 저장해 두었다가 다음 방문 때 바로 보여 주고, 시트의 새 데이터가 오면 바꿉니다.
- 보안: `index.html` 안의 `<script>`를 고치면 보안 설정(CSP)의 해시도 바꿔야 합니다. 일정·링크 수정은 시트나 `data.js`에서만 하세요.
