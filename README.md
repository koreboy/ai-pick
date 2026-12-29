# AI Pick · 0.2 Preview

**[Download AI-Pick-0.2.html · 다운로드](https://github.com/koreboy/ai-pick/releases/download/v0.2.0/AI-Pick-0.2.html)**　·　[Release & checksum](https://github.com/koreboy/ai-pick/releases/tag/v0.2.0)

Save the file and open it in your browser. HTML 파일을 저장한 뒤 브라우저에서 열어 주세요.

**Turn a messy product list into comparable data.** Check missing fields, catch duplicate models and export Product JSON-LD locally. No account, Python installation or API key required for the desktop browser edition.

[한국어 안내](#한국어-안내) · [Open the source file](index.html) · [Release checks](RELEASE.md)

## Try it

Download the HTML file above and open the saved file in a recent desktop browser. Switch between **English** and **한국어** at the top right. The first visit follows your browser language, with English as the fallback. Language preference is the only setting stored, where supported.

1. Click **Try sample**. Orbit Air is missing its model.
2. Select Orbit Air and enter `OA-10`. Both rows now pass. Try changing the model to `OM-20` to flag both duplicates.
3. Review a brief, export the audit report or download the entire catalog as JSON-LD. All example data is fictional.

| Export | Purpose |
| --- | --- |
| JSON | Reopen the editable catalog, including incomplete entries |
| CSV | Review normalized fields and errors in a spreadsheet |
| JSON-LD | Export checked products as a list of Product objects |
| Product brief | Copy selected details into an AI conversation |

## Import contract

UTF-8 CSV with a unique header row, or a JSON object or array. Use the in-app template. Only these keys are retained.

```json
{"name":"Orbit Mini","brand":"North Bay","model":"OM-20","price":"49000","currency":"KRW","source_url":"https://example.com/om-20","description":"USB-C speaker","specs":"Weight=310 g\nPower=10 W"}
```

- First six fields required. Enter positive prices without grouping separators, up to 12 digits and four decimal places. Currency is checked for three letters only. Source URLs must use HTTP or HTTPS.
- Optional specs are unique key=value pairs separated by newlines. Limit 500 products, 4 MiB per file and 10,000 characters per field.
- CSV formula-like cells are prefixed with an apostrophe. Keep JSON for editing. Save before closing or refreshing. Neither local edits nor source files are uploaded by the app.
- This is a rule-based editor. It does not visit source URLs, verify prices or promise ranking in search or AI recommendations. Review the data and escape it appropriately before embedding in HTML.

## 한국어 안내

저장한 HTML을 브라우저로 열고 오른쪽 위에서 한국어를 선택하세요. **예시 보기 → Orbit Air 선택 → 모델명 OA-10 입력 → 전체 목록 JSON-LD** 순으로 체험합니다. 실제 상품은 CSV 양식에 맞춰 불러오세요. 영문 열 이름은 변경하지 마세요. 가격과 설명의 사실 여부는 판매자가 확인해야 합니다. 작업 내용은 창을 닫기 전에 JSON으로 저장하세요.

## Development

Run `node --test test.mjs` with Node 22+ for offline logic tests. The optional legacy CLI only lists missing fields in one product. Run `python app.py sample.json` or `python -m unittest` with Python 3.10+.
