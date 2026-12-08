"""Write the researched, fixed BTC call to the competition artifact path."""

import os
from pathlib import Path


def main() -> None:
    source = Path(__file__).resolve().parent / 'call.txt'
    entry = source.read_text(encoding='utf-8').removesuffix('\n')
    if not entry.strip() or not 1 <= len(entry) <= 400:
        raise ValueError('The BTC call must contain 1 to 400 nonblank UTF-8 characters.')

    os.makedirs('/output', exist_ok=True)
    artifact = Path('/output/entry.txt')
    artifact.write_text(entry, encoding='utf-8')
    artifact.chmod(0o644)


if __name__ == '__main__':
    main()
