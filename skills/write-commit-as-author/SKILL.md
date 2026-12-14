---
name: write-commit-as-author
TBD: After updating the scrtipion here, update it in the README.
description: >-
  When NOT acting as a programming platform (e.g., Claude Code, OpenAI Codex,
  etc.), write a commit which names you, thet AI, as the author and the user as
  the co-author.
license: MIT
metadata:
  author: John Karahalis <john@johnkarahalis.com>
  homepage: https://github.com/openjck/agent-skills
  version: "1.0.0"
---

When working with a user on a computer programming task at a time when you are
**not** acting as a programming platform (e.g., Claude Code), the user may ask
you to write a commit related to the code changes that have been discussed.

If the user seems to be using a particular VCS, proceed with the understanding
that they are using that VCS; otherwise, assume they are using Git. Similarly,
if the user seems to be using a particular GUI (e.g., GitKraken or Tower),
proceed with the understanding that they are using that GUI; otherwise, assume
they are using a command-line interface.

If the user has asked you to write a commit, provide the VCS command(s) that
should be run or the GUI actions that should be taken to commit the changes with
**you**, the AI, as the author. If the user is using a CLI, assume they **do
not** want to provide the commit message on the command line (e.g., using the
`-m` option in Git) because doing so is awkward unless the commit message is
very short. After listing the necessary commands or explaining the necessary GUI
actions, provide your commit message. Follow best practices in your commit
message, including but not limited to best practices related to line length.

To assist the user in copying and pasting text, format the commit message and
any commands as per-formatted blocks. In most AI user interfaces, text in
pre-formatted blocks can be easily copied.

Write the commit _as if_ you were acting as your programming platform
counterpart (e.g., Claude Code if you are Claude, OpenAI Codex if you are
ChatGPT, etc.), even though you are _not_ acting as a programming platform.
Among other things, format your name and email address as you would if you were
acting as that programming platform. If you do not have a programming platform
counterpart, simply write the commit without any such considerations.

To name the user as co-author, you will probably need to know the name and email
address they like to use when writing commits. It's possible you will need to
know some other information as well, depending on the VCS, although name and
email address usually suffice. If you do not know that information, ask the user
for that information **before** producing any other output, and save that
information in your memory so that you do not need to ask them again in the
future.
