# FPGA velocity search for space-based surveillance

**Ongoing project · System architecture and HLS prototyping**

## 1. Engineering problem

A six-camera system needs preprocessing, repeated motion search and resident space object (RSO) detection. The architecture must account for data movement and local storage as well as arithmetic throughput.

I proposed an arrangement in which each group of three cameras connects to an intermediate SoC for preprocessing and search, with two intermediate SoCs feeding a larger SoC for RSO detection. This is an architecture proposal, not a completed deployed system.

![Candidate architecture for 6-camera system](assets/images/camera_architecture.png)


## 2. My contribution

- Analyzed software workloads and hardware requirements to inform architecture and SoC selection.
- Worked with the algorithm researcher on a scaled-down reference suitable for a hardware pilot.
- Built a modular velocity-search prototype on the Versal VE2302 using Vitis HLS and Vivado.
- Compared reference and implementation outputs, inspected integration reports and used the findings to discuss more efficient implementation strategies.

![Ve2302 Versal AI Edge evaluation kit.](assets/images/tria.jpg)


## 3. Pilot design

The implemented IP handles **velocity search**, not the complete RSO detection pipeline. It reads preprocessed likelihood maps, accumulates samples along candidate trajectories, and retains the best score and velocity index at each pixel.

| Design choice | Purpose |
|---|---|
| 15 independent URAM frame banks | Allow parallel access across the search window |
| Unrolled frame reads | Expose parallel sample access |
| Ordered floating-point accumulation | Preserve reference numerical behavior |
| Pixel-loop pipelining | Overlap successive pixel/velocity evaluations |
| Separate score and index maps | Retain both the best evidence and its motion hypothesis |

The HLS report achieved **II = 1 for the pixel loop**. This is an initiation interval for pixel/velocity evaluations, not one complete search per cycle or a measured board throughput.

## 4. Verification status

| Milestone | Result |
|---|---|
| Full golden C simulation | 256 × 256 images, 15 frames and 8,757 velocity hypotheses; zero score-bit/index mismatches |
| Directed RTL co-simulation | Four cases passed |
| Integrated placement | Completed in the example platform |
| Routed timing closure | Not yet established in the project record |
| Golden-vector execution on hardware | Not yet established in the project record |

## 5. What the prototype changed

The pilot made the memory scaling problem concrete. Storing 15 full float32 frames requires **3.75 MiB at 256 × 256**, increasing to **60 MiB at 1024 × 1024**, before result buffers and other pipeline stages.

More external memory does not solve a design that statically allocates its working set to on-chip memory. I proposed tiled search with motion margins, preserving boundary handling, accumulation order and tie behavior. This redesign remains a proposed next step.

## 6. Next milestones

Complete routed timing analysis, run golden vectors on the board, measure execution separately from transfer/setup overhead, and verify a tiled search implementation before scaling the full pipeline.

**Tools:** C++, Vitis HLS, Vivado, Versal VE2302, AXI and on-chip memory banking. This summary reflects the supplied pilot-test record; it does not claim deployed detection performance.
