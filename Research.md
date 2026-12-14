# Mental tests

[Play](https://raw.githack.com/JadanPoll/Frontier.Human_Esolang/main/Bench.html) · [Practice over a webpage](https://raw.githubusercontent.com/JadanPoll/Frontier.Human_Esolang/main/Mental-Bench.user.js)

**Start with a round.** If something felt interesting, describe it in your own words before opening the attempts or reading an explanation. A correct answer can still have a rough spot. “Nothing stood out” is a useful entry too.

The tables are a menu of prompts. **Play** names an existing mode. **Idea** marks a variation to try manually or implement later. Examples illustrate a family, and the generator may use different numbers. Moving right changes one demand where possible. Which direction feels harder is open.

[Numbers](#numbers) · [Money](#money-and-scale) · [Recall](#recall-and-interruption) · [Code](#mental-execution) · [Construction](#construction-and-search) · [Beyond numbers](#beyond-numbers) · [Controls](#controls-for-any-family)

## Numbers

| Family | First prompt | Change one thing | Availability |
|---|---|---|---|
| Familiar products | 17 × 8 | Same factors in reverse order | Play · fixed preset, reverse is an idea |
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
