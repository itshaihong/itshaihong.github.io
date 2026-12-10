# LeNet-5 across CPU, GPU and FPGA

**CEG5203 graduate team project · Wang Yuda and Haihong Yu**

## 1. Goal and contribution

The project compared implementations of LeNet-5 for MNIST digit recognition across desktop CPUs, OpenCL GPU execution and a Kria embedded platform. My contribution included co-designing FPGA inference acceleration, integrating processor and programmable-logic execution, and evaluating end-to-end latency. The measurements below are **team project results**.

## 2. Implementations

- Trained a LeNet-5 model with PyTorch and exported parameters for other inference paths.
- Implemented convolution, pooling and fully connected operators in C++ / OpenCL.
- Evaluated pure C++ and OpenCL CPU execution on Kria.
- Connected custom convolution and fully connected IP blocks to the processing system through DMA.

![Kria programmable logic integration with convolution and fully connected IP blocks](assets/images/lenet-integration.png)

*Source: CEG5203 presentation, slide 17.*

The convolution design used pipelining and DSP multiplication. The fully connected block used pipelining and an unroll factor of eight. Parameters were scaled by 256 for fixed-point arithmetic over 32-bit integer interfaces: this represents **eight fractional bits**, not an INT8 quantization implementation.

## 3. Desktop benchmark

Evaluation on 10,000 MNIST test images. The batched CPU result is shown separately because amortized batch throughput is not the same as single-image latency.

| Implementation | Reported average time (ms/image) | Accuracy |
|---|---:|---:|
| PyTorch CPU, batch = 1 | 0.331 | ~98.8% |
| Pure C++ CPU | 0.341 | ~98.9% |
| OpenCL GPU | 0.136 | ~98.8% |
| PyTorch CPU, batch = 1,000 | 0.024 | ~98.8% |

The GPU implementation was faster than the reported single-image CPU paths. It did not beat the batched PyTorch result on amortized time per image. Source: presentation slides 9–12.

## 4. Kria benchmarks

### CPU / OpenCL CPU execution

| Implementation | Reported average time (ms/image) | Accuracy |
|---|---:|---:|
| Pure C++ CPU | 38.4174 | 98.89% |
| OpenCL CPU | 2.50108 | 98.89% |

This comparison uses 10,000 test images. OpenCL here runs on the CPU; it is not the programmable-logic implementation. Source: slides 13–16.

### Python / programmable-logic execution

| Implementation | Reported average time (ms/image) | Accuracy on selected 100 images |
|---|---:|---:|
| Python CPU baseline | 428.641 | 100% |
| Python + conv1 accelerator | 335.160 | 100% |
| Python + conv1 + fc1 accelerators | 333.062 | 100% |

These results use a separate 100-image benchmark under PYNQ. They should not be directly compared with the optimized C++ / OpenCL CPU benchmark above. The reported 100% accuracy is for that subset, not the entire MNIST test set. Source: slides 22–26.

## 5. Engineering lesson

Offloading conv1 reduced end-to-end time, while adding fc1 gave only a small additional improvement. Faster kernels alone do not eliminate host execution, data movement and unaccelerated layers.

Next optimizations identified in the project included retaining weights on the device, accelerating the second convolution, reducing host round-trips, batching and operator fusion. These are proposed improvements, not measured results.

**Tools:** PyTorch, C++, OpenCL, Kria, PYNQ, FPGA HLS and DMA. Source: *Hardware Accelerated LeNet-5 for Handwritten Digit Recognition*, CEG5203 final project presentation.
