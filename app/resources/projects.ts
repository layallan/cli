const imageRoot = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images`;

// Add future releases here; the resource page renders this list in order.
export const projects = [
  {
    name: "SPDC_BO",
    title: "Adaptive pump shaping for quantum entanglement",
    description:
      "Bayesian optimization of pump fields for high-dimensional orbital-angular-momentum entanglement. A lightweight surrogate example demonstrates adaptive control and recovery from wavefront aberrations.",
    image: `${imageRoot}/resources/spdc-highlight.png`,
    imageAlt:
      "SPDC setup with a 355 nm pump laser, spatial light modulator, simulated phase aberration, BBO crystal, and single-photon detectors connected through machine-learning feedback.",
    github: "https://github.com/layallan/SPDC_BO",
  },
  {
    name: "DeepTimeGate",
    title: "Deep reconstruction through scattering",
    description:
      "Temporal segmentation and hybrid deep reconstruction for upconversion imaging through scattering in epsilon-near-zero materials. Includes training and evaluation code, with links to data and pretrained weights.",
    image: `${imageRoot}/highlights/deeptime-gate.png`,
    imageAlt:
      "Upconversion imaging setup and neural reconstruction workflow for recovering images through scattering.",
    github: "https://github.com/layallan/DeepTimeGate",
  },
  {
    name: "InverseInjectorShaping",
    title: "Inverse design of optical waveforms",
    description:
      "Physics-guided surrogate models and inverse optimization of ultrafast optical waveforms for nonlinear electromagnetic dynamics, demonstrated through electron-beam emittance control. Includes simulation data and pretrained models.",
    image: `${imageRoot}/highlights/inverse-shaping.png`,
    imageAlt:
      "Photoinjector simulation, surrogate training, and inverse laser waveform optimization to reduce electron-beam emittance.",
    github: "https://github.com/layallan/InverseInjectorShaping",
  },
  {
    name: "TrapNet_EVs",
    title: "Label-free extracellular vesicle classification",
    description:
      "Deep learning for classifying individual extracellular vesicles from nanoaperture optical-tweezers signals. Resources support model evaluation, signal preprocessing, and visualization of learned features.",
    image: `${imageRoot}/highlights/vesicle-biosensing.png`,
    imageAlt:
      "Extracellular vesicle isolation, optical trapping measurements, and deep-learning classification workflow.",
    github: "https://github.com/layallan/TrapNet_EVs",
  },
  {
    name: "GaitMotion",
    title: "Pathological gait forecasting",
    description:
      "A multitask gait dataset and baseline models for estimating gait parameters from inertial-sensor recordings, covering normal, stroke, and Parkinson’s walking patterns.",
    image: `${imageRoot}/resources/gaitmotion.png`,
    imageAlt:
      "GaitMotion project overview for gait analysis from wearable inertial-sensor recordings.",
    github: "https://github.com/layallan/GaitMotion",
  },
] as const;
