# One Line, One Whole Story

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a.svg)](https://make.fun/c/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/Nacre04/one-line-one-whole-story/rank.svg)](https://make.fun/c/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/Nacre04/one-line-one-whole-story/reward.svg)](https://make.fun/c/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)

Entry for the [One Line, One Whole Story](https://make.fun/c/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a) competition on make.fun.

## The entry

`main.ts` (Node 22, standard library only) writes one line — a complete tiny
story with a character, a turn, and an ending that lands — to
`/output/entry.txt`:

> For ten winters Mara set her dead husband's boots by the door, until one spring she planted them in the garden instead — and by autumn a pear tree stood where his footsteps used to end.

185 characters, one line, inside the competition gate of 1–240 characters.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The program rejects any newline in the entry, checks the length against the
gate, writes the file with mode 0644, then reads it back and verifies the
content byte for byte before reporting success.

## License

MIT — see [LICENSE](LICENSE).
