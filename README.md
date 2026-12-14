# Frontier.Human_Esolang

[**Play Mental Bench**](https://raw.githack.com/JadanPoll/Frontier.Human_Esolang/main/Bench.html) · [Install quick practice on any site](https://raw.githubusercontent.com/JadanPoll/Frontier.Human_Esolang/main/Mental-Bench.user.js) · [Mental test taxonomy](Research.md)

How do I actually compute something in my head? Each `.human` file holds a long-form account or a proposed strategy. Its `.v` neighbor gives a hardware implementation of the same operation within a stated range. The first accounts are hypotheses. Personal observations belong alongside them.

## Quick practice while reading

Tap the translucent **∑** for a round with your last settings (30 seconds on first use). Drag it out of the way. Before the first answer, tap **Settings** to choose any mix. Once you submit or skip, **End round** takes you to the score. Choose a family in the sidebar. Counts show how many exercises are selected in each family. Changing families keeps your mix. Duration and Start stay at the bottom. Press Start to remember the mix. Each checked mode appears once per shuffled cycle. Use **×** or Escape to return to reading.

The userscript runs on ordinary HTTP and HTTPS pages where the manager grants access. The drill opens along the right edge. The button and drill each have a local frame to isolate taps, typing and keyboard shortcuts from page listeners. Sites that dismiss their UI on focus loss can still do so. Practice requires no remote page load. Settings and the last 20 rounds use manager storage when available. The standalone page has its own history.

If you installed the old Zetamac shortcut, replace it with the new script and enable site access. The bundled version follows manager updates. **Latest standalone** checks GitHub on launch using the [tree viewer’s approach](https://github.com/JadanPoll/Learning_Visualizations_Taxonomy/blob/main/RSM_Tree_Viewer.html). Bookmark the Play link above. A commit-specific URL stays pinned. A failed version check leaves a warning on the branch copy.

On touchscreens the number pad opens with the round. Use ⌫ to correct a digit. Money adds a decimal key, and each drill shows its own extra keys below the digits. Physical keyboards still work.

### Mixing exercises

Tap multiple options within a drill to mix them. Keep at least one option in each active group. Each selected range or snippet family appears once per shuffle. RISC-V and x86 have independent settings. Hex can run in both directions. Missing operator shows the full result for small facts. Larger cards show only the last digit or last two digits. For example, `84 ? 7 → …2` asks which result ends in 2. Each of the four signs produces a different visible ending, and division is exact.

**Chain** tracks one value. **Registers** tracks two or three. Choose the sequence lengths and the allowed updates (add, subtract, double). Each update is drawn independently, so repeats count twice. A moving marker and a 100 ms gap separate steps, even identical ones. Every register gets an update. After the last step, answer for the named register or pair.

### Money

Select any combination of the seven question types. A bare number uses the unit named in the prompt. An explicit suffix overrides that unit. For $2M, enter `2` when asked for millions, `2m`, `2000K`, `.002b` or `$2000000`. Tap a unit first to enter the coefficient at any pace, or append the suffix as you type. For example, tap K and then enter 2000 to answer $2M. Percent questions accept a number with or without %. A correct suffix advances immediately. Bare money answers wait up to 320 ms for continued typing. Enter accepts a correct value immediately.

## Record an account

After the round, open **What did you notice?** to write freely. **Review answers** opens separately. Browsing history leaves the current setup intact. **Play again** continues with your final adjustments. From history, **Replay starting settings** restores how that round began and draws fresh questions. Older rounds offer their saved settings. Review can show just the misses and skips. For sequences it reports both total time and time to answer after the last step. Copy the entry into a `.human` file or export the session as JSON. Keep your original words separate from later explanations. Existing example accounts are suggestions to read afterward.

| Operation | Accounts and candidate explanations | Hardware reference |
|---|---|---|
| Addition | [Addition.human](Arithmetic.Addition.human) | [Decimal adder](Arithmetic.Addition.v) |
| Multiplication | [Multiplication.human](Arithmetic.Multiplication.human) | [Decimal multiplier](Arithmetic.Multiplication.v) |
| Money | [Money.human](Representation.Money.human) | [Fixed-point percentage](Representation.Money.v) |
| Recall | [Recall.human](Memory.Recall.human) | [Two registers](Memory.Recall.v) |
| Execution | [6502.human](Execution.6502.human) | [6502 subset](Execution.6502.v) |

<details><summary>Practice controls</summary>

Every typed or keypad answer advances as soon as it matches, including Chain, Registers, recall, hex and assembly. Keep typing or correct mistakes without a penalty. Skip moves on for zero points. Operator taps submit immediately. Make 24 advances automatically when your expression equals 24 and uses each digit once. Adjacent factors work, as in `(9−1)(5−2)`. A correct answer earns the displayed points. Misses and skips earn zero. Switching tabs ends the round. Edit both ranges directly. Subtraction reverses addition and division reverses multiplication. For example, fixing the factors to 17 and 8 gives 17 × 8 or 136 ÷ 8. The default factors are 12–20 × 2–12. The sidebar keeps each family’s controls together. History contains past rounds and the version link.

During a round, tap **− / +** beside the exposure time or operand size. Changes apply only to the current drill. Pace takes effect on its next sequence step or its next ordinary prompt. Size takes effect the next time that drill appears. **Round settings → Drill adjustments** lists overrides and lets you restore the defaults for one drill. Arithmetic always uses both operand ranges from setup. Hex and Missing operator use their selected ranges as well. These prompts hide the digit control, including in mixed rounds. A size of 1–3 decimal digits changes the main operand or starting value. Chain and Registers also scale their additions and subtractions within the available balance. The 6502 caps immediates at two decimal digits for this control. Make 24 keeps its four single digits. The setup defaults apply to drills without a saved override.

Open **Round settings** to change exposure or reuse an earlier answer. Recall defaults to **None**. Choose one, two or a shuffled mix of both to insert a question about that earlier answer after each group of correct responses. A miss or skip resets the group. Clear the modes and choose a lag for continuous recall. **Show prompt** controls exposure independently. Registers and Chain present one step at a time.

The assembly modes interpret short generated snippets. Immediates are decimal on RV32I and x86, hexadecimal on 6502. Register answers use hexadecimal. Carry takes 0 or 1. These are bounded instruction subsets. Only the 6502 has a companion hardware model so far.

</details>

<details><summary>How points work</summary>

Addition and subtraction start with decimal width, then add half a point per carry or borrow and half per extra column in the longest consecutive run. The review shows G, P and K in units-first order. Consecutive outgoing carries can include independent generators.

Multiplication counts digit products, extra rows and half a point per row or reduction carry. Division adds one point to the inverse product. Assembly counts half a point per executed instruction. Other modes use provisional task weights. Round to the nearest integer with a one-point floor. Compare like settings. These are reference costs, not measured cognitive ability or FPGA timing.

The browser computes scores independently of the Verilog. [Verify.ys](Verify.ys) supplies example Yosys checks for the hardware subset.

</details>

<details><summary>Maintaining the userscript</summary>

Edit [Bench.html](Bench.html) for the shared drill and [Overlay.js](Overlay.js) for the floating interface. Run `python3 Build.py` to bundle the current drill into [Mental-Bench.user.js](Mental-Bench.user.js). Bump the userscript version when publishing an update.

</details>
