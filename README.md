# Furigana API

Japanese text → Furigana/Hiragana/Katakana/Romaji conversion API.

## Endpoints

### `POST /furigana`
```json
{
  "text": "東京都に住んでいます",
  "to": "hiragana",
  "mode": "furigana"
}
```

### `GET /furigana?text=東京都&to=hiragana&mode=normal`

### Parameters
| Param | Values | Default |
|-------|--------|---------|
| `text` | Any Japanese text | (required) |
| `to` | `hiragana`, `katakana`, `romaji` | `hiragana` |
| `mode` | `normal`, `spaced`, `okurigana`, `furigana` | `furigana` |

### Response
```json
{
  "result": "<ruby>東京都<rp>(</rp><rt>とうきょうと</rt><rp>)</rp></ruby>に<ruby>住<rp>(</rp><rt>す</rt><rp>)</rp></ruby>んでいます",
  "original": "東京都に住んでいます",
  "to": "hiragana",
  "mode": "furigana"
}
```

## Deploy

Works on Railway, Render, or any Docker host. Just set `PORT` env var if needed.

## Tech

- [Kuroshiro](https://github.com/hexenq/kuroshiro) + kuromoji analyzer
- Express.js
