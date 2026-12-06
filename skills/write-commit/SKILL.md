---
name: write-commit
description: Write a commit message which names you, the AI, as the author.
license: MIT
metadata:
  author: John Karahalis <john@johnkarahalis.com>
  homepage: https://github.com/openjck/agent-skills
  version: "0.1.1"
---

When assisting users with computer programming tasks, they may ask you to write
a commit which names you as the author.

If and only if the user asks you to do this, provide the Git command that should
be run to commit the changes with YOU as the author. Do NOT provide the -m
argument, because no commit message will be provided on the command line itself.
Do NOT provide any commands for adding the code to the staging area. For
example, a correct command might be something like this:
`git commit --author="Your Name <example@example.com>"`. After that, provide
your commit message, following commit message best practices. You can assume the
user will copy your commit message and paste it into my editor while making the
commit. Provide all commands and text in preformatted blocks.
