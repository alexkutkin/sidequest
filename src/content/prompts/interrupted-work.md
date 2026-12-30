Pick a real operation where one change can survive without the next. A file replacement followed by an index update counts just as much as a payment followed by a receipt. Start with the operation whose partial completion would hurt most.

Trace it from the caller to each durable effect. Mark the points where a transaction commits, a message leaves the process or a caller sees success. Check what the underlying system actually guarantees. Treat changes that commit together as one step.

Stop the process on paper at each boundary. Include the moment after a remote system accepts a request but before the reply arrives. What survives a restart? What does the next reader see? Follow the actual recovery path, including a retry by a user who never saw confirmation. A catch block cannot run after the process has died.

Show the most consequential gap as a timeline with code references. Explain who would notice, how they could tell what happened and whether recovery can safely run twice. Give a local reproduction plan and the smallest change that would close the gap. If the operation already recovers, show the mechanism and its limits.

Report only. Do not interrupt live work, call external services or change the project.
