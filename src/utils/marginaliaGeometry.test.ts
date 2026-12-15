import test from "node:test"
import assert from "node:assert/strict"
import {
  formatCount,
  isLight,
  orbitPoint,
  ovalPath,
  parseMarks,
  qrMatrix,
  underlineMorph,
} from "./marginaliaGeometry"

test("parseMarks parses underline (*...*) and oval ([...]) tokens accurately", () => {
  const parsed = parseMarks("Construo *sistemas multiagente* com [dados reais] agora.")
  assert.deepEqual(parsed, [
    { text: "Construo ", mark: "" },
    { text: "sistemas multiagente", mark: "under" },
    { text: " com ", mark: "" },
    { text: "dados reais", mark: "oval" },
    { text: " agora.", mark: "" },
  ])
})

test("parseMarks leaves unclosed delimiters as literal text", () => {
  const parsed = parseMarks("Sem fechamento *aqui e [aqui")
  assert.deepEqual(parsed, [{ text: "Sem fechamento *aqui e [aqui", mark: "" }])
})

test("ovalPath and underlineMorph are deterministic for the same seed", () => {
  assert.equal(ovalPath(120, 40, 9), ovalPath(120, 40, 9))
  assert.notEqual(ovalPath(120, 40, 9), ovalPath(120, 40, 10))
  const m = underlineMorph(300, 12)
  assert.ok(m.from.startsWith("M"))
  assert.ok(m.to.startsWith("M"))
  assert.notEqual(m.from, m.to)
})

test("qrMatrix generates valid square matrix for agency URLs and rejects oversized payloads", () => {
  const grid = qrMatrix("https://github.com/dotojr123")
  assert.ok(grid !== null)
  assert.equal(grid.length, grid[0].length)
  assert.ok(grid.length >= 21)

  const tooLong = "https://example.com/" + "a".repeat(120)
  assert.equal(qrMatrix(tooLong), null)
})

test("isLight distinguishes light paper colors from dark night colors", () => {
  assert.equal(isLight("#f4f3ef"), true)
  assert.equal(isLight("#18191d"), false)
  assert.equal(isLight("#3b5bdb"), false)
})

test("formatCount formats integers and decimals in pt-BR style", () => {
  assert.equal(formatCount(60, 0), "60")
  assert.equal(formatCount(49.5, 1), "49,5")
})

test("orbitPoint places phase 0.25 in front and 0.75 behind", () => {
  const front = orbitPoint(0.25, 92, 30, 0)
  const back = orbitPoint(0.75, 92, 30, 0)
  assert.equal(front.front, true)
  assert.equal(back.front, false)
})
