# Frontier.Human_Esolang

[**Play Mental Bench**](https://raw.githack.com/JadanPoll/Frontier.Human_Esolang/main/Bench.html) · [Install the Zetamac shortcut](https://raw.githubusercontent.com/JadanPoll/Frontier.Human_Esolang/main/Mental-Bench.user.js) · [Related research](Research.md)

How do I actually compute something in my head? Each `.human` file holds a long-form account or a proposed strategy. Its `.v` neighbor gives a hardware implementation of the same operation within a stated range. The first accounts are hypotheses. Personal observations belong alongside them.

| Operation | Candidate mental route | Hardware reference |
|---|---|---|
| Addition | [Round and compensate](Arithmetic.Addition.human) | [Decimal propagate and generate](Arithmetic.Addition.v) |
| Multiplication | [Recognize a nearby factor](Arithmetic.Multiplication.human) | [Four decimal partial products](Arithmetic.Multiplication.v) |
| Money | [Hold the unit apart](Representation.Money.human) | [Fixed-point percentage](Representation.Money.v) |
| Recall | [Maintain two answers](Memory.Recall.human) | [Two registers and valid bits](Memory.Recall.v) |
| 6502 | [Track wraparound and flags](Execution.6502.human) | [Decoded binary-mode subset](Execution.6502.v) |

<details><summary>What changes at the boundaries?</summary>

Compare 543 + 457 with 555 + 555. Both generate three outgoing carries. Only the first depends on propagating the units carry through two more columns. Try 999 + 1 to see what recognition buys you. Signed inputs, larger widths and alternative strategies are discussed in the paired files. The decimal circuits accept valid unsigned BCD.

</details>

## Mental Bench

Pick a mode, level and duration. Enter submits once. A correct answer earns the displayed points. Misses and skips earn zero. Switching tabs ends the round. Expand **Review** afterward to record a strategy, copy a `.human` entry or export JSON. The latest 20 rounds stay in browser storage on the hosting origin. Keep private notes off shared hosting.

**Exposure & recall** controls flash time and lag. Registers and Chain show one step at a time, then ask for the result. Recall uses preceding correct answers and clears on a miss. The fixed multiplication preset uses 12–20 × 2–12.

The optional userscript adds a link on [Zetamac](https://arithmetic.zetamac.com/game?key=8d1f93fb). The independent drill opens in a new tab. Bookmark the **Play** link above. Like the [RSM Tree Viewer](https://github.com/JadanPoll/Learning_Visualizations_Taxonomy/blob/main/RSM_Tree_Viewer.html), it resolves main to a specific commit. A pinned URL stays pinned. Use **Check latest** to resolve main again. If GitHub is unavailable the branch copy opens with a warning.

<details><summary>How points work</summary>

Addition and subtraction start with decimal width, then add half a point per carry or borrow and half per extra column in the longest consecutive run. The review shows G, P and K in units-first order. Consecutive outgoing carries can include independent generators.

Multiplication counts digit products, extra rows and half a point per row or reduction carry. Division adds one point to the inverse product. Assembly counts half a point per executed instruction. Other modes use provisional task weights. Round to the nearest integer with a one-point floor. Compare like settings. These are reference costs, not measured cognitive ability or FPGA timing.

The browser computes scores independently of the Verilog. [Verify.ys](Verify.ys) supplies example Yosys checks for the hardware subset.

</details>
