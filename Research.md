# Mental tests

[Play](https://raw.githack.com/JadanPoll/Frontier.Human_Esolang/main/Bench.html) · [Practice over a webpage](https://raw.githubusercontent.com/JadanPoll/Frontier.Human_Esolang/main/Mental-Bench.user.js)

**Start with a round.** If something felt interesting, describe it in your own words before opening the attempts or reading an explanation. A correct answer can still have a rough spot. “Nothing stood out” is a useful entry too.

The tables are a menu of prompts. **Play** names an existing mode. **Idea** marks a variation to try manually or implement later. Examples illustrate a family, and the generator may use different numbers. Moving right changes one demand where possible. Which direction feels harder is open.

[Human ISA](#designing-a-human-isa-why-train-small-problem-spaces) · [Numbers](#numbers) · [Missing digits](#complete-the-missing-digits) · [Money](#money-and-scale) · [Recall](#recall-and-interruption) · [Code](#mental-execution) · [Construction](#construction-and-search) · [Boolean synthesis](#boolean-synthesis-and-make-24) · [Beyond numbers](#beyond-numbers) · [Controls](#controls-for-any-family)

## Designing a human ISA: why train small problem spaces?

The ISA analogy is not merely a naming convention for Human Esolang. It gives us an engineering question: **which operations should become readily available cognitive primitives, and which should remain compositions of those primitives?** The aim is not to memorize the largest possible table, nor to solve every problem from first principles. It is to acquire a repertoire that makes substantially larger computations cheaper.

Consider practicing multiplication with factors restricted to 13–20 and 1–12: only 96 ordered pairs. The repeated encounters and short feedback loop allow an answer that initially required calculation to become familiar enough to retrieve, sometimes before the deliberate calculation begins. See [the original introspective account](notes.human): the player describes a sense of numerical consonance or discordance, then a tentative pattern completion, and finally explicit computation if the earlier routes prove insufficient. These are observations about subjective strategy, not established separate neural mechanisms.

### Instruction utility rather than sheer difficulty

| Available primitives | One possible implementation of 187 × 7 |
|---|---|
| Single-digit products | 700 + 560 + 49 = 1,309 |
| Extended multiplication repertoire | 126 × 10 + 49 = 1,309, using 18 × 7 directly |

If 18 × 7 is immediately retrievable, the second route needs fewer partial products and fewer intermediate values to maintain. The benefit is not that 18 × 7 is intrinsically difficult; it is that it can act as a building block in harder problems. The same idea applies to division, proportions, estimation and other domains where familiar numerical relationships can be reused.

This resembles the design tradeoff behind a small RISC-style instruction set versus a richer instruction repertoire, and, more loosely, Babbage's design problem of how much numerical structure to embody in a calculating mechanism. A larger repertoire is not automatically better: every addition has acquisition and retention costs, and a rarely useful primitive may not repay them. Conversely, restricting oneself to the smallest possible primitives can impose unnecessary decomposition and working-memory costs.

The analogy has limits. An ISA is an architectural contract, not a claim about how its instructions are physically implemented. Human retrieval is variable, context-sensitive and fallible; deliberate procedures can become automated with practice. The useful correspondence is the separation between available operations, their execution costs, and the strategies that compose them.

| Architecture concept | Human counterpart |
|---|---|
| Instruction repertoire | Familiar operations and numerical relationships |
| Instruction latency | Time to retrieve or execute an operation |
| Register pressure | Intermediate values competing for working memory |
| Instruction selection | Choosing a decomposition or shortcut |
| Instruction extension | Acquiring a reusable, increasingly automatic operation |
| Workload profiling | Discovering which primitives repeatedly help in meaningful tasks |

### What should be internalized?

Candidate extensions include products from 13–20 × 1–12, squares, complements to 100 and 1,000, common fractions and percentages, powers of two, decimal–hexadecimal equivalences, and multiples of 25 or 125. Their utility depends on the computations we actually want to perform. A programmer inspecting register values and a person doing financial arithmetic may benefit from different repertoires.

There are three complementary capabilities to develop:

- **Acquisition:** make useful primitives readily accessible through repeated, low-friction practice.
- **Composition:** learn to recognize when those primitives can replace a longer procedure.
- **Scheduling:** organize the calculation so fewer intermediate values must be retained at once.

A small problem space favors repeated retrieval and rapid correction; a broad problem space places greater demands on generalizable computation and strategy selection. Neither is inherently superior. Problem-space cardinality, difficulty and compositional utility are distinct training variables. A drill can be easy yet valuable because it develops a constituent capability that is costly inside a larger task.

### The reasonable compositional frontier

A further observation from practice: intuitively mastering a harder arithmetic repertoire can make the previously familiar repertoire feel substantially more instantaneous and trivial. This suggests that expansion and consolidation need not be separate phases. A more demanding operation may repeatedly recruit simpler operations, enrich their associations, or encourage more economical strategies. It may also simply change one's perception of difficulty. These are competing or complementary explanations, not established causal mechanisms.

The human ISA can therefore exhibit several directions of transfer:

| Direction | Possible effect |
|---|---|
| Upward | Automated primitives reduce the cost of composing harder operations. |
| Downward | Training harder compositions reinforces or reorganizes capabilities already acquired. |
| Lateral | Familiar relationships and strategies help with neighboring, untrained problems. |

The **reasonable compositional frontier** is the region where new demands are substantial enough to develop competence, yet familiar and constrained enough that existing abilities can be recruited productively and feedback remains informative. Operating here may consolidate lower levels more economically than continuing to drill them in isolation.

But the frontier is multidimensional. Moving from a 12-times table to a 20-times table and then a 30-times table extends the same axis. Each extension can be useful, and learning the 30-times table might make the 20-times table feel even more trivial. Nevertheless, the marginal benefit may diminish relative to developing another constituent capability. The next worthwhile challenge is not necessarily a larger operand.

| Frontier / lever | Example | Capability it could develop |
|---|---|---|
| Repertoire breadth | 13–20 × 1–12, then 21–30 × 1–12 | More directly retrievable products |
| Compositional arity | 7 × 13 × 4 | Choosing grouping and retaining intermediate results |
| Working-memory retention | Briefly show 17 × 8; hide it before the response | Maintaining operands or results without external support |
| Sequential depth | Start at 17; ×3, +9, ×2, −7 | Updating a running computation |
| Independent state width | A = 13, B = 17; A ×= 4, B += 9, A −= 7, B ×= 3; report A and B | Maintaining and updating two independent mental registers |
| Strategy flexibility | Complete a partially erased product or find a missing factor | Choosing between retrieval, estimation, forward computation and inverse inference |

These are distinct dimensions even though particular exercises recruit several at once. Three-factor multiplication, for example, can expose both the availability of multiplication facts and the ability to regroup a calculation economically. Dual-register exercises add state-management demands that a larger multiplication table alone does not directly exercise. Better performance on these tasks would not, by itself, establish a domain-general increase in working-memory capacity.

A useful training policy is to shift the frontier when another lever promises greater downstream utility, not when the current repertoire reaches arbitrary perfection. If arithmetic retrieval is already cheap but running computations fail because intermediate values are lost, improving state management may be more valuable than adding another hundred facts. Conversely, if the arithmetic inside a register exercise consumes nearly all available attention, returning to a restricted arithmetic repertoire may be the economical intervention.

This is analogous to optimizing an architecture against its actual workload: improving instruction latency, expanding instruction coverage, increasing usable register capacity, and improving scheduling solve different bottlenecks. They can also reinforce one another. The objective is to develop a balanced, composable field of competence rather than maximize a single benchmark.

A lightweight investigation: periodically revisit a fixed set of base-ISA problems and fresh matched compositions after training a different frontier. Compare accuracy and latency, including delayed revisits and first responses where observable. Contrast broader multiplication practice with chain or register practice on their respective transfer tasks. Treat subjective ease as useful evidence to record separately from measured speed. The purpose is to discover which lever is worth pushing next, not to turn every enjoyable practice session into a controlled experiment.

### Does the instruction extension actually pay off?

A useful experiment is to compare performance on fresh three-digit-by-one-digit products before and after practicing the restricted table. Use matched but untrained problems whose efficient decomposition can exploit the new facts (e.g., 173 × 8 before and 178 × 7 afterward), alongside comparable problems that do not benefit as directly. Examine accuracy, response latency, and reported intermediate-value burden. Also note whether the player spontaneously uses the new decomposition: adding an instruction does not guarantee that the cognitive equivalent of a compiler will select it.

Fast retrieval of trained pairs alone demonstrates acquisition, not transfer. Improved performance on larger problems is evidence of practical leverage; comparing routes and control problems helps distinguish that leverage from general practice effects. The automatic acceptance of correct answers makes rapid experimentation pleasant, but eventual correctness does not establish first-attempt accuracy.

The broader design objective is **computational leverage per unit of acquisition and retention effort**, not maximum memorization or maximum difficulty. Mental Bench lets us play with the design of that repertoire, observe what becomes intuitive, and discover which constituent capabilities unlock more ambitious mental computation.

## Numbers

| Family | First prompt | Change one thing | Availability |
|---|---|---|---|
| Familiar products | 17 × 8 | Same factors in reverse order | Play · Multiply, swap the ranges |
| Column addition | 123 + 234 | 127 + 235 | Play · Add |
| Carry pattern | 555 + 555 | 543 + 457 | Play · Add |
| Long borrowing | 864 − 321 | 804 − 327 | Play · Subtract |
| Partial products | 37 × 8 | 37 × 48 | Play · Multiply |
| Exact division | 136 ÷ 8 | 1,776 ÷ 48 | Play · Divide |
| Remainder | 136 ÷ 8 | Give only the remainder of 139 ÷ 8 | Idea |
| Signed numbers | 47 − 38 | 38 − 47 | Idea |
| Complement | 763 + ? = 1,000 | Change the target to 997 | Idea |
| Nearby factors | 47 × 53 | 47 × 54 | Play · Multiply, matched pairs are an idea |
| Powers | 2¹⁶ | 2¹⁶ − 2⁸ | Idea |
| Fractions | 3/8 as a decimal | 3/8 of 240 | Idea |
| Comparison | Which is bigger, 17 × 8 or 13 × 11? | Give the distance between them | Idea |
| Estimate | Nearest thousand to 398 × 47 | Decide whether it exceeds 18,700 | Idea |
| Repair | Is 17 × 8 = 134? | Give the signed correction | Idea |
| Reuse | 23 × 17 followed by 24 × 17 | Insert an unrelated sum between them | Idea |

## Complete the missing digits

**Idea.** Start with a true equation and hide one or more digits. The player sees the partially filled equation and enters the missing digits to make it true. Each box holds one decimal digit. Boxes can appear in an operand, in the result, or on both sides.

| What the player sees | Digits to enter, left to right | One available heuristic cue |
|---|---|---|
| `4,998 × 2,003 = 10,010,9□□` | `94` | The visible places narrow the work to the last two columns. The suffixes 98 and 03 multiply to 294. |
| `4,9□8 × 2,003 = 9,970,□34` | `7, 9` | Work backward from the visible 3 in the tens column to recover the factor digit, then use its carry to fill the product digit. |
| `9,99□ × 10,00□ = 99,999,984` | `6, 4` | The product is 16 below 10,000 squared. Try factors four below and four above 10,000. |

**Worked card.** For the middle card, the last three product digits depend only on multiplying the factor's last three digits by 3. The units give `8 × 3 = 24`, carrying 2. The tens calculation `3 × □ + 2` must end in the visible 3. Only 7 works, giving 23 and another carry of 2. The hundreds calculation is then `3 × 9 + 2 = 29`, so the second blank is 9.

The mask determines which **heuristic cues** survive. Moving a blank from the product into a factor can turn forward calculation into backward inference. A visible neighboring digit can settle a carry, and a near-square can suggest a shortcut across the entire equation. To compare strategies, keep the equation fixed and move a blank. Record what the player noticed before revealing a worked route.

**Generation rule.** Check all fillings against the entire visible equation, including place value and leading-digit restrictions. Hiding digits in a true equation guarantees at least one solution. It can leave several. For a card scored against one answer, keep only masks with a unique completion.

### What has been assessed?

| Precedent | What the task supports |
|---|---|
| [Balanced Assessment Program, *Fractured Multiplication* (2000)](https://hgse.balancedassessment.org/docs/m010tr.pdf) | A partially erased multiplication with blanks in both factors and the product. Students find one completion, enumerate all completions, and justify completeness. These are three distinct scoring goals. |
| [Herbert, Comprehensive School Mathematics Program evaluation (1975), Test Ib](https://files.eric.ed.gov/fulltext/ED142440.pdf#page=24) | Second graders recovered one or two erased digits in completed addition or subtraction problems as part of a curriculum evaluation. |
| [NLSMA, *Letter Puzzles I*, scale X601](https://web.stanford.edu/group/csli-suppes/techreports/IMSSS_180.pdf#page=63) | A related eight-minute scale used repeated letter substitutions in addition and subtraction. Its intended construct was solving unfamiliar mathematical situations. The report flags dependence between answers within a puzzle and possible effects of speed. |
| [Siegler & Lemaire (1997)](https://pubmed.ncbi.nlm.nih.gov/9090145/) | A method for studying strategy choice separately from skill at executing an assigned strategy. Their multiplication experiments compared mental arithmetic, paper, and calculator use. Applying that distinction to missing-digit heuristics is a proposed extension. |

For Mental Bench, the observable result is whether a player reconstructs the erased digits accurately under the stated conditions. The mask determines which evidence is informative. On `4,9□8 × 2,003 = 9,970,□34`, column reasoning gives both digits, but estimating the factor from `9,970,000 ÷ 2,000` can also prune candidates. One correct response cannot distinguish the routes. To probe spontaneous cue selection, compare fresh cards before and after a targeted hint, then vary the cue on another card. Treat any inference about the player's strategy as tentative. The sources above give educational precedents and methods; an adult norm or validity estimate for the proposed Mental Bench score would require separate evidence.

## Money and scale

| Family | First prompt | Variation | Availability |
|---|---|---|---|
| Unit shift | $0.7M in K | $0.007B in K | Play · Money, multiple jumps are an idea |
| Mixed units | $3.7B + $85M in M | Ask for B instead | Play · Money, alternate output is an idea |
| Percent of amount | 17% of $37M | 0.7% of $3.7B in M | Play · Money |
| Part of whole | $7M as a percent of $2B | Swap the scale and ask for basis points | Play · Money, basis points are an idea |
| Per person | $3B across 150M people | How many people if each gets $20? | Play · Money, inverse is an idea |
| Reverse growth | $96M after 20% growth | $96M after 20% decline | Play · Money, decline is an idea |
| Paying cash | Change from $20 for $13.76 | Hand over $21.01 instead | Idea |
| Split bill | $84 across three people | Include 15% tip before splitting | Idea |
| Rates | $120M annually per month | $38/hour at 35 hours/week for 48 weeks | Idea |
| Margins | Buy for $80, sell for $100. Markup? | Same transaction. Margin? | Idea |
| Percent vs points | Rate moves from 4% to 5%. Difference in points? | Relative increase? | Idea |
| Successive changes | +20%, then −20% | Find the increase that reverses a 20% fall | Idea |
| Ratios | $4B purchase at 8× revenue. Revenue? | Same revenue, new price of $3.5B. Multiple? | Idea |
| Dilution | Own 100 of 1,000 shares | Issue 250 more. New ownership percentage? | Idea |
| Speech | Hear a revenue figure and margin once | Hear a second company before the question | Idea |
| Real conversation | Read one sentence from a report, then hide it | Retain the figure while reading the next sentence | Idea |

## Recall and interruption

| Family | First prompt | Variation | Availability |
|---|---|---|---|
| Flash | Keep 17 × 8 visible | Hide after 1.5 s, 750 ms or 400 ms | Play · Exposure |
| Previous answer | ANS[−1] + 7 | ANS[−2] + 7 | Play · Recall |
| Accumulator | A = 42, then +7, ×2 | More updates before the question | Play · Chain |
| Registers | Update A and B independently | Add C or request A + B | Play · Registers |
| Late query | Present a series of register writes | Pick which register to read at the end | Play · Registers |
| Raw operands | Remember 17 and 8 | Reveal the operation only after they vanish | Idea |
| History type | Recall the previous result | Recall the second operand of that problem | Idea |
| Rolling window | Sum the last two incoming digits | Sum the last three while the stream continues | Idea |
| Reordering | Repeat 8, 3, 6, 2 | Reverse it, sort it or return positions 1 and 3 | Idea |
| Interrupt | Pause a subtotal, solve a side problem, resume | Put the interruption before or after a carry | Idea |
| Nested interrupt | A, B, resume A | A, B, C, resume B, resume A | Idea |
| Competing values | Keep 136 while computing 72 + 8 | Keep 136 while computing 138 − 2 | Idea |
| Delayed comparison | Three products disappear. Largest? | Largest minus smallest? | Idea |
| Prospective rule | Solve sums normally | On the next multiple of 7, report the previous answer | Idea |
| Modality | Read digits and type the result | Hear digits and type, or read and say it | Idea |

## Mental execution

| Family | First prompt | Variation | Availability |
|---|---|---|---|
| Hex conversion | 183 → hex | $B7 → decimal | Play · Hex |
| RV32I | Trace ADDI and XORI | SLLI, XOR and a BNE loop | Play · RISC-V |
| x86 Intel | Trace MOV, ADD and XOR | SHL, DEC and JNZ | Play · x86 |
| 6502 | Follow A and X | Predict carry after wraparound or a loop | Play · 6502 |
| ISA switching | Stay in one ISA | Draw each snippet from two or three ISAs | Play · RISC-V + x86 or All assembly |
| Equivalent programs | Follow one transformation in RV32I | Same inputs and transformation in x86 | Idea |
| Bit fields | Extract the low nibble of 0xB6 | Replace bits 5 through 3 with 010 | Idea |
| Shift and rotate | Shift 0x81 left one bit in a byte | Rotate left, then rotate through carry | Idea |
| Signed interpretation | Interpret 0xF8 as unsigned | Interpret it as signed eight-bit | Idea |
| Stack | Push A, change A, pop X | Two nested saves with different restore targets | Idea |
| Addressing | Read a table at base + index | Read a pointer from the table, then dereference | Idea |
| Aliasing | Update two separate variables | Make both pointers refer to the same word | Idea |
| Reverse execution | Predict a final byte | Recover any valid initial byte from the final state | Idea |
| HDL edges | Exchange two registers on one clock edge | Compare blocking and nonblocking assignments | Idea |
| Pipeline | Follow a value through three stages | Introduce a stall or flush on the second edge | Idea |
| Boolean logic | Evaluate a mux tree | Find all selects that yield a specified output | Idea |
| Bytecode | Trace two pushes and ADD | Insert DUP, SWAP and a conditional jump | Idea |

## Construction and search

| Family | First prompt | Variation | Availability |
|---|---|---|---|
| Operator | 8 ? 4 = 32 | Allow a missing pair of operators | Play · Missing operator, pair is an idea |
| Target expression | Use 2, 3, 4, 5 once to make 24 | Try 3, 3, 8, 8 | Play · Make 24 |
| Four fours | Make 17 with four 4s | Restrict available operations | Idea |
| Factor recovery | Find nontrivial factors of 143 | Give the nearest pair for 360 | Idea |
| Constraint | Smallest multiple of 17 above 100 | Require an odd multiple | Idea |
| Parentheses | Insert grouping into 8 + 4 × 2 to make 24 | Count valid groupings | Idea |
| Synthesis | Map 7 to 43 with +1 and ×2 | Find a shortest sequence or establish impossibility | Idea |
| Debugging | Find the first wrong line of a calculation | Repair it with one changed digit | Idea |
| Counterexample | Does rounding commute with addition? | Give a counterexample using tenths only | Idea |

## Boolean synthesis and Make 24

**Idea.** Make 24 gives you four operands, a target, and a small set of operations. You supply the missing expression. Boolean synthesis preserves that search: you choose intermediate results and compose them to meet a specification. SAT gives you a formula and asks which input assignment makes it true. Both make good puzzles, and the player supplies a different part of the computation in each.

### Make 0x18

Use the bytes `F0`, `33`, `AA`, and `6C` exactly once to make `18` (hexadecimal for 24). Allow bitwise AND, OR, XOR, eight-bit complement, and parentheses. A mask can preserve the bits you want while an XOR can cancel a bit shared by two intermediate values.

<details><summary>One solution</summary>

| Subexpression | Byte |
|---|---|
| `F0 & 33` | `30` |
| `AA & 6C` | `28` |
| `(F0 & 33) ^ (AA & 6C)` | `18` |

</details>

Each bit position can also stand for one row of a truth table. With three inputs, one byte holds all eight rows. Bitwise operations then compose functions on all input combinations at once. This gives the byte puzzle a direct path to circuit synthesis.

### Which part of the computation is missing?

| Exercise | Given | Supply |
|---|---|---|
| Execution | Inputs and operation | Output or final state |
| Inversion / SAT | Operation and required output | An input that produces it |
| Synthesis | Available parts and target behavior | An expression or circuit |
| Verification | Inputs, operation and claimed result | Whether the claim holds |
| Optimization | A working implementation and cost model | A cheaper equivalent implementation |
| Counterexample search | Two implementations | An input on which they disagree |

| Proposed game | Given | Player's objective |
|---|---|---|
| Bitwise 24 | Four bytes and a target byte | Build an expression using each byte once |
| SAT / MaxSAT | A formula in clauses | Satisfy every clause, or maximize the number satisfied |
| SOP / POS | A truth table | Construct a sum of products from the 1-rows, or a product of sums from the 0-rows |
| Karnaugh map | Minterms and optional don't-cares | Cover the required cells with as few groups as possible, then minimize literals |
| Logic golf | A function, gate library and cost rule | Lower the implementation cost |
| NAND-only / MUX synthesis | Target function and permitted components | Realize it with NAND gates or multiplexers |
| Missing gate / reverse ALU | Partial circuit or ALU input/output examples | Find a compatible operation, then choose another input to distinguish alternatives |
| Equivalence / counterexample | Two expressions | Decide whether they agree on every input, or exhibit a disagreement |
| Inverse execution | Program and final registers | Recover a compatible initial state |
| LUT programming / decoding | A function or its INIT bits | Encode the function or recover an equivalent expression |
| FSM tracing / inference | Transition rules and an input stream, or observed traces | Predict the final state, or construct a machine consistent with the observations |

### Decode a LUT3

Given `INIT = 8'hCA`, what is `F(A,B,C)`? Use address `4A + 2B + C`, with bit 0 holding the output for `000`.

<details><summary>Read the two halves as functions</summary>

For addresses `000, 001, 010, 011`, the outputs are `0, 1, 0, 1`: they follow C. For `100, 101, 110, 111`, the outputs are `0, 0, 1, 1`: they follow B. A selects which half to read, so `assign F = A ? B : C;`.

</details>

| INIT | Function under this address convention |
|---|---|
| `AA`, `CC`, `F0` | C, B, A respectively |
| `80`, `FE` | Three-input AND, three-input OR respectively |
| `96` | Three-input XOR |
| `E8` | Majority, also the carry output of a full adder |
| `CA` | Multiplexer with A as select |

### Bitwise Registers

Flash one line at a time. Use unsigned eight-bit registers and a logical right shift. What is the final value of A?

```text
A = 0x3C
B = 0xA5
A ^= B
B &= 0x0F
A >>= 2
A |= B
```

<details><summary>Follow the state</summary>

A becomes `99` after XOR. B becomes `05` after masking. Shifting A gives `26`. The final OR gives **`27`**. All values are hexadecimal.

</details>

| Existing game | Mechanism to borrow |
|---|---|
| [Circuitle](https://apps.charliekrug.com/circuitle/) | Match all eight rows of a truth table, then compare gate count against par |
| [Beat the Synthesizer](https://libfpga.com/golf/) | Score a Verilog expression using Yosys |
| [SAT-Your-Day](https://satlive.org/2019/10/29/SAT-Your-Day.html) | Represent assignments and satisfied clauses visually |
| [Logic Quest](https://sqgate.online/puzzle/) | Limit the gates available to implement a target function |

## Beyond numbers

| Family | First prompt | Variation | Availability |
|---|---|---|---|
| Mental rotation | Rotate a marked L 90° | Choose between rotated and reflected versions | Idea |
| Navigation | Walk north, turn right, walk two blocks | Return using reversed directions | Idea |
| Coordinates | Rotate (3, 7) clockwise about the origin | Move the pivot to (1, 2) | Idea |
| Permutation | Apply ABCD → CADB once | Repeat it or undo it | Idea |
| Time | 23:47 + 38 minutes | Cross a timezone and a day boundary | Idea |
| Physical units | 72 km/h in m/s | Distance covered in 35 seconds | Idea |
| Music | Transpose three notes up two semitones | Keep intervals while changing the starting note | Idea |
| Reading | Resolve a pronoun after a clause | Insert a second plausible referent | Idea |
| Ordering | A precedes B, C follows B. Who is last? | Add an unrelated chain and ask what is undecidable | Idea |
| Rule switching | Report digit parity | Alternate parity and greater-than-five judgments | Idea |
| Inhibition | Tap the direction of the middle arrow | Surround it with arrows facing the opposite way | Idea |
| Visual change | Inspect a 3×3 marked grid | Hide it, move one mark, identify origin and destination | Idea |

## Controls for any family

| Change | Range to explore | Preserve for the comparison |
|---|---|---|
| Exposure | Persistent → brief → spoken once | Same question format |
| Cadence | Self-paced → fixed stream | Same number of items |
| Width | One value → several independent values | Same updates per value |
| Depth | One step → many dependent steps | Same operation family |
| Delay | Immediate → one turn → two turns | Same kind of intervening task |
| Interruption | Silence → unrelated task → similar task | Same interruption duration |
| Cue | Target known upfront → target revealed last | Same underlying state |
| Representation | Digits → words → symbols → audio | Same numerical value |
| Response | Select → type → construct | Same information shown |
| Familiarity | Familiar pattern → neighboring case → new domain | Similar surface size |

## From a round to a .human entry

1. Record the event while it is fresh. Use your own language, however incomplete.
2. Open the attempts afterward. Keep the exact prompt and response next to the account.
3. If you want to investigate, write a possible explanation separately. Leave room for a rival explanation and one changed example that might distinguish them.
4. Keep the original wording when revising an interpretation. A second account can disagree with the first.

Points are a game reward. No formal account of what happened is required to play.

<details><summary>Optional implementation references for later</summary>

| Reference | Useful for |
|---|---|
| [Zetamac](https://arithmetic.zetamac.com/) | Minimal timed arithmetic |
| [24 Game](https://www.24game.com/pages/tournament-handbook) and [Four Fours](https://mathworld.wolfram.com/FourFours.html) | Expression construction rules |
| [Easy 6502](https://skilldrick.github.io/easy6502/) | Stepping through a byte trace |
| [jsPsych](https://github.com/jspsych/jsPsych) | Browser presentation and input collection |

</details>
