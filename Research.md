# Human computation and mental arithmetic

The closest match I found for the proposed language is PRIMs. The closest match for the scoring problem is Blum and Vempala. I found no single project in this search that also pairs personal strategy reports with Verilog and timed practice.

| Work | What to borrow | How to use it here |
|---|---|---|
| [Taatgen, PRIMs](https://www.ai.rug.nl/~niels/prims.html) · [pyprims tutorial](https://github.com/ntaatgen/pyprims/tree/main/tutorial) | Reusable primitives, variable binding, operator learning and production compilation. Toggle the diagrams between cognitive and computing terminology. | Before inventing syntax, express a repeated strategy using existing primitives. Check if the same sequence explains a different task. |
| [Blum and Vempala, The Complexity of Human Computation](https://doi.org/10.1073/pnas.1801839117) | An explicit model of operations a human can perform mentally and measures of their cost. | Separate reference work from observed response time. Test whether a stable cost per operation predicts unfamiliar inputs. |
| [Cogulator](https://github.com/Cogulator/Cogulator) | Written GOMS methods yield time and working-memory estimates. | Compare two routes to one result. Count what must remain live while a new intermediate is computed. |
| [Python ACT-R](https://github.com/CarletonCognitiveModelingLab/python_actr) | Executable cognitive architecture with production rules and memory. | Explore retrieval versus calculation when the same numerical fact becomes familiar. |
| [Siegler and Lemaire, choice/no-choice](https://siegler.tc.columbia.edu/wp-content/uploads/2019/02/sieglerlemaire97.pdf) | Separate choosing a strategy from executing it. | Compare free choice, required column work and required compensation on matched problems. Record noncompliance. |
| [Imbo, Vandierendonck and De Rammelaere, carry operations](https://pubmed.ncbi.nlm.nih.gov/17455078/) | Both count and value of carries affect difficulty. | Test whether tracking carry magnitude improves multiplication scoring over the current count. |
| [Landy, Silbert and Goldin, Estimating Large Numbers](https://eric.ed.gov/?id=EJ1014519) | Some adults place large number words at misleadingly regular intervals. | Compare equal values expressed in M, B and expanded digits. Separate unit slips from arithmetic slips. |
| [24 Game](https://www.24game.com/pages/tournament-handbook) · [Four Fours](https://mathworld.wolfram.com/FourFours.html) | Construct an expression under constraints. | Accept alternative solutions. The generator's witness gives an upper bound on required search. |
| [Easy 6502](https://skilldrick.github.io/easy6502/) · [instruction reference](https://www.nesdev.org/obelisk-6502-guide/reference.html) | Step instructions and inspect register and flag changes. | Ask for a byte or carry after a trace. An instruction count and a chip cycle count measure different things. |
| [jsPsych](https://github.com/jspsych/jsPsych) · [arithmetic trainer](https://github.com/svembden/arith_trainer) | Browser experiments and a precedent for expanding Zetamac. | Keep timed play small. Use experiment tooling later if counterbalancing and repeatable trials warrant it. |

## First comparison worth running

Use fresh, width-matched triples with three outgoing carries. Vary whether a carry is independently generated or propagated, and whether the answer is round. Include a copy-only baseline with the same answer length. Randomize order. Keep exposure constant. Ask for a retrospective note before showing the reference trace to avoid suggesting a strategy.

Compare median correct response time, misses and skips separately. The current app measures from prompt onset to submission, including reading, typing and any timed presentation. Its random practice rounds do not implement this controlled protocol. A single fast answer cannot identify a mental mechanism.

## When to give a strategy an instruction name

Keep the prose until the proposed operation recurs, has identifiable inputs and outputs, and makes a prediction that could fail. A useful first candidate is retaining a correction while computing a rounded subtotal. Look for the same failure in time arithmetic, cash change and address offsets. Preserve the raw observation even if the explanation changes.
