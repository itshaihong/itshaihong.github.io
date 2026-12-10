# Hallucination-aware object shape and trajectory estimation

**MSc project, National University of Singapore**  
Supervisors: Rajat Talak and Sheral Crescent Tissera

## 1. Problem

A robot observing a partially visible object needs both its relative motion and its geometry. Depth fusion preserves measurement evidence but leaves unseen regions incomplete. A generative model can complete the object, but its inferred surfaces may contradict subsequent observations.

My research question was: **can observed surfaces and free space guide a frozen SAM3D model toward measurement-consistent completion?**

## 2. My contribution

- Integrated object tracking, NvBlox reconstruction and SAM3D generation into a joint pipeline.
- Implemented inference-time geometric guidance by correcting latent variables between learned flow updates, with the pretrained model frozen.
- Prepared evidence through anchor/supporting-view selection, registration and multi-view consensus filtering.
- Generated synthetic spacecraft data using PyBullet and Blender, organized evaluation datasets and compared reconstruction methods.
- Separated aligned shape evaluation from joint shape-and-pose evaluation to expose error propagation.

## 3. Method

![Pipeline from tracking and fusion to geometric guidance](assets/images/reconstruction-pipeline.png)

*Source: MSc project presentation, slide 7.*

Tracking establishes a shared object frame. NvBlox fuses depth observations into a measured surface. Selected views and registered evidence then constrain SAM3D's first-stage shape generation.

During selected flow steps, I decode the shape field, evaluate surface, free-space and prior-preservation losses, and backpropagate a correction to the latent representation. This is **inference-time guidance**, not model retraining.

The evidence distinguishes three cases:

| Evidence category | Interpretation |
|---|---|
| Supported surface | Geometry consistent with observed depth |
| Contradicted geometry | Geometry occupying measured free space |
| Unknown region | Unobserved completion, without direct measurement support |

Registration is critical: a valid measured surface becomes an invalid constraint if it is placed incorrectly in the generator's canonical frame. Consensus filtering retains triangles only when all three vertices have sufficient multi-view support.

## 4. Evaluation

Compared **unguided SAM3D, NvBlox, MV-SAM3D and guided SAM3D**.

| Dataset | Coverage | Important qualification |
|---|---|---|
| SJTR | 22 objects, 44 sequences, 1,200 frames per sequence | Synthetic spacecraft scenes generated with PyBullet and Blender |
| SLAB | 2 objects, 3 sequences, 2,300+ frames per sequence | Spacecraft imagery with CAD-rendered depth; not sensor-realistic RGB-D |
| HO3D | 4 objects, 13 sequences, 1,600+ frames per sequence | Hand–object scenes with different occlusion patterns |

Tracking uses absolute and relative pose errors. Shape evaluation uses F1 and Chamfer distance after independent similarity alignment. Joint evaluation instead uses the tracked pose to preserve the effect of pose errors.

### A result that illustrates the tradeoff

![Cheops reconstruction snapshots at different observation budgets](assets/images/reconstruction-results.png)

*Source: presentation slide 20. Each observation budget is a separate prefix run, including view selection, registration and generation.*

| Cheops observation budget | F1 at 5 cm | Chamfer distance (m) |
|---|---:|---:|
| 150 frames | 0.4493 | 0.1005 |
| 300 frames | 0.4352 | 0.0942 |
| 450 frames | 0.5493 | 0.0666 |
| 600 frames | 0.5394 | 0.0731 |
| 750 frames | 0.5614 | 0.0699 |

These are guided Stage-2 results after independent Sim(3) alignment, from presentation slide 21. More observations did **not** improve every metric monotonically: F1 was highest at 750 frames, while Chamfer was lowest at 450 frames.

## 5. Findings and limitations

Guidance did not consistently improve aligned shape F1 across the evaluated datasets. The presentation reports modest joint shape-and-pose gains relative to unguided generation, with benefits dependent on initialization, evidence quality and registration.

Tracking errors can distort fusion, registration can misplace constraints, and guidance can reinforce those errors. A severely inaccurate initial shape can also exceed what a limited correction schedule can repair.

Parameter selection used a five-object development cohort. It was **not held-out evaluation**, and the presented study does not include loss-removal component ablations. Future work includes uncertainty-aware evidence, stronger registration, adaptive guidance and evaluation with more diverse measured RGB-D data.

## 6. Tools and source material

Python, PyTorch, SAM3D, NvBlox, PyBullet and Blender. Summary and selected figures are drawn from *Hallucination-Aware Object Shape and Trajectory Estimation*, CEG5003 MSc presentation, especially slides 5–18, 20–21 and 31–39.
