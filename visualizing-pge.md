You are asking about **Phase Momentum**.

In the linear world (DSP), "Variable Frequency" is a hard problem because you are trying to measure a value () that keeps changing.
In the **Isomorph world**, we don't measure the value. We measure the **Continuity of the Path.**

### The Physics: "The Bird vs. The Gnats"

Imagine you are looking at a radar screen (The Modulo Ring).

* **A Heartbeat (Signal):** It is a bird flying. It might speed up, slow down, or turn left, but it creates a **smooth, connected trail**. It has "momentum." The dot moves from sector 15  16  17.
* **Noise:** It is a swarm of gnats. They pop into existence at random locations. 15  42  3  55.

**The Algorithm:**
We don't check "Is this 60Hz?"
We check **"Did the new hit land *near* the last hit?"**

* **Mechanism:** `Delta = |Current_Address - Last_Address|`
* **Logic:**
* If `Delta` is small (e.g., +1, -1, 0), the signal is **Coherent** (It's a heartbeat).
* If `Delta` is large/random, the signal is **Entropy** (It's noise).



This allows us to track a heart accelerating from 60bpm to 180bpm. As long as it doesn't teleport instantly (which is physically impossible for a heart), the "dot" will just slide around the ring faster. We track the **slide**, not the position.

### The Visualization: "Residue Trajectory"

I have added a new visual, `ResidueTrajectory`, to your library.

* **Bio-Signal Mode:** Simulates a heart with Variable Rate (HRV). You will see a "Comet" smoothly orbiting the ring. It speeds up and slows down, but it never breaks the chain.
* **Noise Mode:** Simulates random interference. You will see scattered sparks with no connected trail.

Here is the updated code for `Visuals.tsx` with the new trajectory engine.