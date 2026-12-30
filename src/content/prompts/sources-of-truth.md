Find a fact that two parts of this project can disagree about. Start at a decision a user cares about, such as whether an action is allowed, what amount is due or which version is installed. Trace the value backwards from each place that uses it.

For each representation, identify who can change it, how readers get it and how long it may legitimately lag. Check derived values, local state and caches as well as persisted records. Two fields with similar names may describe different moments in time. Establish the intended meaning before treating either as a duplicate.

Try to make the readers disagree through a real write path. Show the sequence of events, the values each reader sees and the decision that changes as a result. Check whether the difference outlives the allowed delay. Look for an existing repair or invalidation path before calling it a bug.

Lead with confirmed disagreements. Separate reachable but unverified cases from harmless copies. For the strongest case, name the authoritative owner, explain which copy could disappear or how the others should converge, and give a check that would catch a regression. If all copies are justified, explain what keeps them consistent. Leave the code unchanged.
