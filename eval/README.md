# How this game is checked

`python3 eval/run.py` plays the game in a real browser at seven screen sizes and scores it on eight measures drawn from what Alec asked for. Each measure, and every single check inside it, must reach 95. The latest scores are in `RESULTS.md`.

What the score cannot tell you:

- **Whether each fact is right.** It checks that every card names a source, not that a scholar agrees with the wording. Several sources were read as abstracts or excerpts, not in full. A kumu review is still needed.
- **Whether children enjoy it or learn from it.** That needs six to eight year olds playing it.
- **Whether it works on real devices.** iPad, phone, TV and Quest sizes are simulated.

VR and the full tutorial are tested separately.
