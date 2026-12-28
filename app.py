import json
from pathlib import Path


def inspect(file):
    data = json.loads(Path(file).read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict):
        raise ValueError("단일 상품 JSON 객체가 필요합니다.")
    return {"missing": [key for key in ("name", "brand", "model", "price", "currency", "source_url") if data.get(key) is None or not str(data[key]).strip()]}


if __name__ == "__main__":
    import argparse
    cli = argparse.ArgumentParser()
    cli.add_argument("path")
    print(json.dumps(inspect(cli.parse_args().path), ensure_ascii=False, indent=2))
