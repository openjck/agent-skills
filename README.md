These are agent skills that I use for my personal needs. Some may be useful to
others.

## Installation

### Single skill

To install a single skill for use with Claude, choose one from the list below,
then follow Anthropic's
["Add and use custom
skills"](https://support.claude.com/en/articles/12512180-use-skills-in-claude#h_a4222fa77b)
documentation. Although their documentation states that you must upload a ZIP
file of your chosen skill folder, if the skill folder contains only a _SKILL.md_
file, you may directly upload that and only that file, and the skill will be
installed without issue.

To install these skills on another AI platform, please consult their
documentation.

### All skills

Follow these steps to install _all_ of these skills at once as a single package:

1. Install [just](https://github.com/casey/just).
2. Clone this repo and navigate to its working directory.
3. Run `just build`. A file named _dist/agent-skills-openjck.zip_ will be
   created.
4. Upload _agent-skills-openjck.zip_ to your AI platform, similarly to how you
   would have installed a single skill, as explained above.

Upon following these steps, a "package" will appear named _agent-skills-openjck_
which contains all of these skills.

## Usage

Most AI platforms invoke skills automatically when they decide they are relevant
to the given prompt. If your platform does not, you might be able to invoke the
skill manually by typing `/` in the prompt input box.

## Skills

The following skills are provided by this project:

| Skill                                                     | Description                                                                                                                                                                                                                                               |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [create-ics](./skills/create-ics)                         | Help add one or more events to a digital calendar by providing a valid ICS file for the event(s) that are described.                                                                                                                                      |
| [organize-notes](./skills/organize-notes)                 | Rewrite and reorganize rough notes, highlighting any action items.                                                                                                                                                                                        |
| [sell-online](./skills/sell-online)                       | Help the user list an item for sale in an online marketplace.                                                                                                                                                                                             |
| [test-knowledge](./skills/test-knowledge)                 | Help one improve their understanding of a topic by reading their summary of the topic, correcting any mistakes in their understanding, encouraging them to write a new summary, and repeating this process until they provide a summary that is accurate. |
| [write-commit-as-author](./skills/write-commit-as-author) | When NOT acting as a programming platform (e.g., Claude Code, OpenAI Codex, etc.), write a commit which names you, thet AI, as the author and the user as the co-author.                                                                                  |
