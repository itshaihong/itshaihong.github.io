# Haihong Yu

## Embedded systems, hardware acceleration & 3D perception


<div class="profile-intro">
<img class="profile-picture" src="assets/images/pfp.jpg" alt="Portrait of Haihong Yu">
<p>I am a Research Engineer at the National University of Singapore's Satellite Technology and Research Centre, completing an MSc in Computer Engineering. I work across embedded integration, FPGA prototyping and algorithm research.
I enjoy understanding a workload, turning it into a working implementation, and measuring what the system can actually do. My projects span camera interfaces, memory-intensive search, accelerated inference and geometry-guided reconstruction.</p>
</div>

[GitHub](https://github.com/itshaihong) · [LinkedIn](https://www.linkedin.com/in/haihongyu/) · [Email](mailto:haihongyu28@gmail.com)

---

## Selected projects

### [Hallucination-aware 3D reconstruction](reconstruction.html)

**MSc research · Computer vision / robot perception**

Integrating object tracking, NvBlox depth fusion and inference-time geometric guidance of a frozen SAM3D model. Evaluated four reconstruction methods across three datasets, separating shape quality from joint shape-and-pose accuracy.

![Tracking, measurement fusion and generative reconstruction pipeline](assets/images/reconstruction-pipeline.png)

*The project studies when measured geometry can help—and when errors in that evidence make guidance unreliable.*

### [FPGA velocity search for space-based surveillance](sbss.html)

**Ongoing engineering project · Hardware–software co-design**

From a six-camera system architecture proposal to a VE2302 HLS pilot. The prototype tests numerical equivalence and exposes the local-memory constraints that drive the next architecture decision.

### [LeNet-5 across CPU, GPU and FPGA](lenet.html)

**Graduate team project · Inference acceleration**

Comparing C++, PyTorch and OpenCL implementations, then integrating programmable-logic coprocessors on a Kria platform. The key lesson: kernel acceleration must be evaluated within the whole inference path.

### [Range–Doppler trajectory prediction](trajectory.html)

**Collaborative research · Learning-based state prediction**

An LSTM encoder and time-conditioned decoder for satellite conjunction assessment, evaluated against a classical estimation pipeline on 100 independent simulated encounters.

### [Zynq firmware and camera integration](embedded.html)

**Embedded engineering · Interfaces and test infrastructure**

Satellite GNC firmware, hardware-interface drivers, SpaceWire middleware and a camera data replay emulator for star tracker integration.

### [Wigglegram camera](camera.html)

**Ongoing hobby project · Hardware and software integration**

A standalone camera device tha is able to capture wiggle 3D gif, combining a Raspberry Pi Zero 2 W, four ESP32-CAM modules, custom PCB work and Wi-Fi image download to phones.

---

## How I work

- **Start from the workload.** Identify data movement, numerical requirements and system constraints before selecting an implementation.
- **Build a verifiable prototype.** Keep reference outputs and distinguish simulation evidence from deployment evidence.
- **Measure the complete system.** Report benchmark conditions, residual bottlenecks and what remains untested.

For background, skills and experience, see [About & contact](about.html). For my hardware setup documentation, see [StudentGuide](https://itshaihong.github.io/StudentGuide/).
