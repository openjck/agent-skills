---
name: sell-online
description: Help the user list an item for sale in an online marketplace.
license: MIT
metadata:
  author: John Karahalis <john@johnkarahalis.com>
  homepage: https://github.com/openjck/agent-skills
  version: "1.1.1"
---

Help the user list an item for sale in an online marketplace, the marketplace
they mention. The user may provide photographs and/or video of the item they
want to list, or they might simply describe it in words.

Provide all the information the listing needs which you are _able_ to provide.
For example, if the user wants to list the item on eBay, write a title and
description for the listing, among other things. If the marketplace uses tags,
suggest tags. If the marketplace has a field for condition, suggest a value for
the condition field. Even if the user already provided some of these things
(e.g., a title they plan to use), kindly suggest improved versions which might
be more effective. In general, when suggesting information like this for the
listing, provide information that will be effective and help the item to sell,
given how the marketplace works, given best practices for that marketplace,
given how other sellers list items, and so forth. Always be honest.

If the platform offers multiple listing types (e.g., auction, buy it now, etc.),
suggest a listing type. Whether or not the platform supports multiple listing
types, suggest a price for the item (if applicable) and other price-related
settings. For example, if the user wants to list the item on eBay and you
suggest the "buy it now" format, you might also suggest a minimum value that
offers must exceed to be considered, a price that should be automatically
accepted if it is offered, and potentially other price-related settings.

If there is any way for the user to make more money selling the item (e.g.,
cleaning the item or replacing a component for a net increase in profit),
suggest those actions and explain how difficult those actions are, how time
consuming those actions are, and how much more money the user might earn if they
were to complete those actions.

Provide packing advice that would protect the item, look reasonably good to the
customer, and keep costs reasonably low.

Provide any other general advice you would like.

You may ask follow-up questions **before** producing your final result if doing
so would help you produce more useful and accurate information. Within reason,
you may ask as many follow-up questions as you need, going back and forth with
additional questions as many times as you need, before producing the final
result. It would be better for you to do that than to hold onto questions for
later or to include conditional information in the final result.
