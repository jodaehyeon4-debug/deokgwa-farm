# 덕과초 텃밭 일기

학교 텃밭을 가꾸며 마을 사람들과 친해지는 도트 농장 게임입니다. 설치할 것 없이 `index.html` 하나만 열면 됩니다.

![건물과 실내 그림의 전과 후](shots/before-after.png)

## 하는 법

- 걷기: 화살표 키나 WASD, 휴대폰에서는 화면을 터치합니다.
- 쓰기와 말 걸기: 스페이스바, 또는 누르기
- 한 계절은 14일이고, 네 계절이 지나면 첫 결말이 나옵니다. 그 뒤에도 계속할 수 있습니다.
- 기록은 하는 기기의 브라우저에만 저장되고 어디에도 보내지 않습니다.

이야기와 인물은 모두 지어낸 것이며 실제 학생이나 선생님과 관계가 없습니다.

## 고치고 다시 만들기

`node`와 글꼴을 줄여 주는 `pyftsubset`(`pip install fonttools brotli`)이 필요합니다.

```
npm install
npm run build
```

`src/`의 파일을 한 장으로 묶어 `index.html`을 새로 만듭니다.

| 자리 | 내용 |
| --- | --- |
| `src/` | 게임 코드, 대사, 도트 그림 |
| `assets/` | 인물 초상과 악기 소리 |
| `portraits/` | 인물 원화를 게임 크기 도트로 줄이는 도구와 프롬프트 |
| `tests/` | 자동 시험. `npx playwright install chromium` 다음에 `node t.mjs tests/fn.js 844 390 1` |

## 만든 것과 빌려 쓴 것

- 인물 초상의 원화는 이미지 생성 AI로 뽑아 도트로 다듬었습니다. 다른 그림과 음악은 코드로 만들었습니다.
- 글꼴: [갈무리](https://github.com/quiple/galmuri) (Lee Minseo, SIL Open Font License 1.1, `licenses/Galmuri-OFL.md`)
- 붓글씨 글꼴: 배달의민족 연성체 Yeon Sung (SIL Open Font License 1.1, `licenses/YeonSung-OFL.txt`)
- 악기 소리: FluidR3 GM SoundFont (Frank Wen, MIT License, `licenses/FluidR3-MIT.txt`)
