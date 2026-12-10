# Wigglegram camera

**Ongoing project · Hobby hardware and software project**

## 1. Goal

Build a standalone multi-camera device that captures different viewpoints into a wiggle 3D gif, and makes the images available to a phone over Wi-Fi.

![Wiggle effect demonstration](assets/images/wiggle.gif.gif)

## 2. My work

I designed PCB hardware and software around a Raspberry Pi Zero 2 W and four ESP32-CAM modules, with Wi-Fi image download to phones.

| Component | Role in the project |
|---|---|
| Four ESP32-CAM modules | Multi-view image capture |
| Raspberry Pi Zero 2 W | Part of the standalone device architecture |
| Custom PCB | Hardware integration |
| Wi-Fi image download | Access to captured images from a phone |

![Breadboard prototype.](assets/images/wiggle_hw.jpg)

![Schematic]()

![PCB layout and routing.](assets/images/HHCAM_pcb.png)

![Power management]()

## 3. What it demonstrates

This independent project combines hardware integration, embedded software and a user-facing image retrieval workflow. It complements my research work by requiring attention to how someone actually interacts with the finished device.




