# AI Pick

Check a single product JSON object for missing fields. Only presence is checked. No data is sent to a shopping service.

Requires Python 3.10+ and no extra packages. Run the commands below from the project root.

# 상품 AI 최적화 프로그램

초기 개발용 프로토타입입니다. 상품 JSON에서 필수 비교 항목의 누락을 점검합니다. 외부 전송과 자동 설치는 수행하지 않습니다.

## 실행

Python 3.10 이상에서 추가 패키지 없이 실행합니다.

```sh
python app.py sample.json
python -m unittest
```

## 개발 예정

제조사 자료 대조 → 누락 정보 확인 → 채널별 데이터 내보내기

실제 고객 자료와 인증 정보는 저장소에 올리지 마세요.
