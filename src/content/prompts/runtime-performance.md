Find one change that could make a noticeable difference to a user waiting for this project. Choose a real operation and a representative input. Define when the wait starts, when the result becomes usable and what must stay correct.

Measure the baseline with the project's existing local tools. Record the command, input size and environment. Repeat enough times to see normal variation. Separate cold and warm runs where relevant. If you cannot measure safely, give a concrete measurement plan and stop short of claiming a bottleneck.

Follow the time along the critical path. Look for work that could disappear entirely. Use a trace, a counter or a controlled change of input size to check your explanation. Estimate the best possible end-to-end gain from removing the suspected cost. Drop the idea if even that gain would be lost in the noise.

Where possible, isolate one change with an existing option or a temporary local experiment outside the working tree. Repeat the same measurement and verify equivalent output. Check a demanding input and look for costs shifted to startup, memory or later requests.

Report the before and after measurements, their spread, and how to reproduce them. Separate estimates from observations. If no meaningful gain survives, show what ruled it out. Leave the project unchanged and avoid live traffic.
