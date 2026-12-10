# Zynq firmware and camera integration

**Research engineering · Satellite systems**

## 1. Scope

My embedded work at NUS STAR includes satellite guidance, navigation and control firmware, hardware-interface drivers and camera integration support on Zynq platforms.

## 2. My contribution

- Developed GNC firmware and hardware-interface drivers on Zynq.
- Built SpaceWire middleware for star tracker integration.
- Built a camera data replay emulator on Zynq-7000 to support integration testing.

## 3. Why replay matters

A replay source separates the integration problem from the availability of the physical camera. It provides a practical way to exercise the data path during development and reproduce integration scenarios.

This work complements my acceleration projects: algorithms only become useful on a device when interfaces, data movement and test infrastructure work together.

## 4. Related work

- [SBSS velocity-search prototype](sbss.html): architecture analysis and HLS verification.
- [LeNet-5 acceleration](lenet.html): processor / programmable-logic integration and latency measurement.
- [StudentGuide](https://itshaihong.github.io/StudentGuide/): hardware and software setup documentation.

This page summarizes my recorded engineering responsibilities. It does not claim flight qualification or publish internal firmware.
