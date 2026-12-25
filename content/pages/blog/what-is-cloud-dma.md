---
title: "What Is Cloud DMA? Hyper-V on One PC"
description: "Cloud DMA is our single-PC Hyper-V stack: installer flow, RAM and firmware requirements, and how GREENWARD fits the cart."
slug: "/blog/what-is-cloud-dma/"
---

# What is Cloud DMA?

Cloud DMA is the Hyper-V layer we run on the same Windows machine as the game. One installer provisions the VM; activation finishes through an encrypted link.

<img src="/images/showcase/apex-esp-silhouettes-indoor-corridor.webp" alt="Indoor Apex Legends bunk room with bright player silhouettes visible through walls and a doorway." width="1024" height="576" loading="lazy" decoding="async" />

## Hyper-V checklist

Windows 10/11 64-bit, VT-x or AMD-V, Hyper-V role enabled, 8 GB RAM (16 GB recommended), plus HVCI, TPM, and Secure Boot on.

## Add-on SKUs

GREENWARD, Static Server, and AWS appear as separate required lines—see the [official Cloud DMA specs page](/apex-legends-cloud-dma/) for current wording.

Questions: [compatibility Q&A thread](/forum/apex-cloud-dma-compatibility/).