Choose a flow where the user could reasonably believe the work finished. Find the promise the product makes, then identify an independent way to tell whether it kept that promise. For example, after a save, what would a fresh session read?

Trace the flow from input through the success signal to the final effect. Look for a point where the two can diverge. Consider a skipped background step, a fallback that looks like real data or a failure that gets swallowed. Follow the actual error handling before reporting a gap.

For the strongest case, describe a safe local way to induce the failure. Compare what the user sees with what actually happened. Identify what an operator could observe, who would receive the signal and whether the user could recover. Distinguish a missing signal from monitoring you cannot inspect.

Show the relevant code and any observations. Label untested scenarios. Recommend the earliest reliable way to detect the mismatch and one useful response. A correction in the UI may help more than an alert. Explain how to avoid flagging normal delays or cancellations.

If you find no silent failure, show which checks protect the flow. Do not modify the project, trigger real alerts or experiment on live systems.
