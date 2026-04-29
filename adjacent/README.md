[← all groups](../README.md)

# 🔬 Adjacent Domains

> Not strictly LLM tooling, but useful when your AI app reaches into these areas.

**51 repos across 4 categories**

---

## 📑 In this group

- [Classical NLP](#classical-nlp) (9)
- [Computer Vision](#computer-vision) (32)
- [Time Series](#time-series) (9)
- [AutoML](#automl) (1)

---

## Classical NLP

Pre-LLM NLP libraries — still the right tool for many narrow tasks.

#### [3b1b/manim](https://github.com/3b1b/manim)

⭐ 86.3k · 🐍 Python · 📜 MIT · 🟢 Active

> Grant Sanderson's (3Blue1Brown) Python animation engine for explanatory math videos. Not LLM-related, but the canonical programmatic-animation toolkit; the more stable community fork lives at ManimCommunity/manim.

**Use if:** You want to script precise mathematical animations the way 3Blue1Brown does (not for AI work directly).

`library` `actively-maintained`

#### [fastai/fastai](https://github.com/fastai/fastai)

⭐ 28k · 📓 Jupyter Notebook · 📜 Apache-2.0 · 🟢 Active

> High-level deep learning library on top of PyTorch that exposes layered APIs for vision, text, tabular, and recommendation tasks, designed alongside the fast.ai course and book to get usable models in a handful of lines.

`library` `actively-maintained`

🔗 [docs.fast.ai](http://docs.fast.ai)

#### [Delgan/loguru](https://github.com/Delgan/loguru)

⭐ 23.8k · 🐍 Python · 📜 MIT · 🟢 Active

> Drop-in Python logging library that replaces the stdlib's handler/formatter/filter ceremony with a single pre-configured `logger`, file rotation/retention/compression, descriptive exception traces, and structured logging. Not LLM-specific but ubiquitous in Python AI codebases.

`library` `actively-maintained` `production-ready`

🔗 [loguru.readthedocs.io](https://loguru.readthedocs.io)

#### [sebastianruder/NLP-progress](https://github.com/sebastianruder/NLP-progress)

⭐ 23k · 🐍 Python · 📜 MIT · 🔴 Dormant

> A long-running community-maintained tracker of the state-of-the-art on the most common NLP tasks (parsing, NER, MT, QA, dialogue, etc.) with datasets and leaderboards. A reference index, not runnable code.

`tutorial`

🔗 [nlpprogress.com](https://nlpprogress.com/)

#### [python/mypy](https://github.com/python/mypy)

⭐ 20.4k · 🐍 Python · 🟢 Active

> The reference static type checker for Python (PEP 484) — adds gradual typing, type inference, generics, and structural subtyping. Not LLM-related, but shows up here because some 'AI tools' lists pull it in.

`library` `actively-maintained` `production-ready`

🔗 [www.mypy-lang.org](https://www.mypy-lang.org/)

<details>
<summary>Show 4 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [unifyai/ivy](https://github.com/unifyai/ivy) | 14.2k | Python | Python library that transpiles ML code between PyTorch, TensorFlow, JAX, and NumPy via `ivy.transpile` so you can use code from any framework inside another. Currently supports PyTorch as a source and TensorFlow/JAX/NumPy as targets. |
| [sqlalchemy/alembic](https://github.com/sqlalchemy/alembic) | 4.1k | Python | Database migrations tool for SQLAlchemy that emits ALTER scripts, supports transactional DDL, and can autogenerate candidate migration scripts by comparing the live DB schema to the SQLAlchemy model. Not LLM-related; included because you'll likely need it in any Python data app. |
| [approximatelabs/sketch](https://github.com/approximatelabs/sketch) | 2.3k | Python | An LLM-powered code-writing assistant for pandas that uses 'data sketches' of dataframe content to give the model relevant context about your data without sending the raw rows. Used inline in notebooks to ask natural-language questions about a DataFrame. |
| [pemistahl/lingua-py](https://github.com/pemistahl/lingua-py) | 1.7k | Python | Python language-detection library (with Rust backend) that accurately identifies languages even from short or mixed-language text using rule-based and Naive Bayes methods, fully offline. |

</details>

## Computer Vision

Detection, segmentation, OCR, multimodal prep.

#### [hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam)

⭐ 92.4k · 🐍 Python · 📜 AGPL-3.0 · 🟢 Active

> Real-time face-swap and one-click video deepfake tool driven by a single source image, with a built-in NSFW content filter and modes for live webcam, face mapping across multiple subjects, and mouth-mask preservation.

**Use if:** You explicitly need a one-click realtime face-swap pipeline and are committed to using it within the project's stated ethical/legal guardrails — there is no enterprise-grade alternative in this lane.

`actively-maintained`

🔗 [deeplivecam.net](https://deeplivecam.net/)

#### [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics)

⭐ 56.5k · 🐍 Python · 📜 AGPL-3.0 · 🟢 Active

> Ultralytics' YOLO library covering detection, tracking, instance segmentation, classification, and pose estimation, distributed via PyPI, conda, and Docker with extensive docs. AGPL-3.0 with a separate commercial license.

**Use if:** You need a batteries-included YOLO training/inference stack that's easy to fine-tune and deploy — and you've checked the AGPL-3.0 terms work for your distribution model.

`library` `cli` `actively-maintained` `production-ready`

🔗 [docs.ultralytics.com](https://docs.ultralytics.com)

#### [deepfakes/faceswap](https://github.com/deepfakes/faceswap)

⭐ 55.2k · 🐍 Python · 📜 GPL-3.0 · 🟢 Active

> Long-running deep-learning face-swap toolkit with extract/train/convert pipelines, multiple model architectures (Phaze-A, Villain, etc.), a GUI, and an explicit ethics manifesto. The original community deepfake project.

`actively-maintained` `production-ready`

🔗 [www.faceswap.dev](https://www.faceswap.dev)

#### [roboflow/supervision](https://github.com/roboflow/supervision)

⭐ 38.2k · 🐍 Python · 📜 MIT · 🟢 Active

> Model-agnostic Python toolkit of reusable computer-vision utilities — detection/tracking annotators, zone counters, dataset loaders/converters — that plugs into Ultralytics, Transformers, MMDetection, Inference, and other detection libraries. The glue layer most CV pipelines end up needing.

`library` `actively-maintained` `production-ready`

🔗 [supervision.roboflow.com](https://supervision.roboflow.com)

#### [facebookresearch/detectron2](https://github.com/facebookresearch/detectron2)

⭐ 34.4k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Facebook AI Research's library for object detection, segmentation, and other recognition tasks, covering Mask R-CNN, Cascade R-CNN, Panoptic, DensePose, PointRend, ViTDet, MViTv2 and more. Models can be exported to TorchScript or Caffe2 for deployment.

`library` `actively-maintained` `production-ready`

🔗 [detectron2.readthedocs.io](https://detectron2.readthedocs.io/en/latest/)

<details>
<summary>Show 27 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [junyanz/pytorch-CycleGAN-and-pix2pix](https://github.com/junyanz/pytorch-CycleGAN-and-pix2pix) | 25.1k | Python | Official PyTorch implementations of CycleGAN (unpaired) and pix2pix (paired) image-to-image translation, updated for Python 3.11 / PyTorch 2.4 with multi-GPU DDP training. Includes the original training/test pipelines and notebooks for reproducing the papers. |
| [OpenBMB/MiniCPM-o](https://github.com/OpenBMB/MiniCPM-o) | 24.4k | Python | On-device omni-modal LLM series taking image, video, text, and audio in and producing text and speech, with a 9B MiniCPM-o 4.5 model targeting Gemini 2.5 Flash quality and full-duplex live streaming via a llama.cpp-omni inference framework and WebRTC demo. |
| [danielgatis/rembg](https://github.com/danielgatis/rembg) | 22.7k | Python | CLI, Python library, and HTTP server for removing image backgrounds via ONNX runtime, with CPU, NVIDIA CUDA, and AMD ROCm backends. Supports single files, batch folders, watch mode, and streaming RGB24 input from tools like FFmpeg. |
| [Zeyi-Lin/HivisionIDPhotos](https://github.com/Zeyi-Lin/HivisionIDPhotos) | 21k | Python | Lightweight AI ID-photo generator that does CPU-only matting, face alignment, custom backgrounds, and print-layout composition, with a Gradio demo, FastAPI service, and Docker image. |
| [sczhou/CodeFormer](https://github.com/sczhou/CodeFormer) | 17.9k | Python | PyTorch implementation of the NeurIPS 2022 paper for blind face restoration via a codebook lookup transformer, with checkpoints and scripts for face enhancement, inpainting, colorization, and video upscaling. Widely used as a face-restoration backend in other UIs. |
| [zai-org/CogVideo](https://github.com/zai-org/CogVideo) | 12.7k | Python | Open-source text-to-video and image-to-video models from Zhipu AI: the original ICLR 2023 CogVideo plus the CogVideoX / CogVideoX1.5 5B family with diffusers integration, image-to-video variants, and DDIM-inversion support. |
| [qubvel-org/segmentation_models.pytorch](https://github.com/qubvel-org/segmentation_models.pytorch) | 11.5k | Python | PyTorch library providing 12 encoder-decoder semantic segmentation architectures (Unet, Unet++, Segformer, DPT, etc.) backed by 800+ pretrained convolutional and transformer encoders. Includes common segmentation losses, metrics, and ONNX/TorchScript export. |
| [Lightricks/LTX-Video](https://github.com/Lightricks/LTX-Video) | 10.1k | Python | Official repo for LTX-Video, a DiT-based text/image-to-video model that targets 50 FPS at 4K with synchronized audio in one pass. Active development is being moved to the LTX-2 repo, which the README points users at. |
| [WongKinYiu/yolov9](https://github.com/WongKinYiu/yolov9) | 9.5k | Python | Official implementation of the YOLOv9 paper (Programmable Gradient Information) with pretrained T/S/M/C/E checkpoints on MS COCO and pointers for ONNX, TensorRT, OpenVINO, TFLite, and ROS deployment. |
| [NVlabs/SPADE](https://github.com/NVlabs/SPADE) | 7.7k | Python | Reference implementation of NVIDIA's CVPR 2019 SPADE / GauGAN paper for semantic image synthesis using spatially-adaptive normalization. Marked superseded by NVIDIA's Imaginaire repo. |
| [geekyutao/Inpaint-Anything](https://github.com/geekyutao/Inpaint-Anything) | 7.6k | Jupyter Notebook | Combines Segment Anything (SAM) with inpainting models like LaMa and Stable Diffusion to remove, fill, or replace any clicked object in images, videos, and 3D scenes. Comes with a local web UI demo. |
| [timothybrooks/instruct-pix2pix](https://github.com/timothybrooks/instruct-pix2pix) | 6.9k | Python | PyTorch implementation of InstructPix2Pix, an instruction-following image editing diffusion model fine-tuned from Stable Diffusion on a 454K-example generated dataset. |
| [SkyworkAI/SkyReels-V2](https://github.com/SkyworkAI/SkyReels-V2) | 6.8k | Python | Inference code and weights for SkyReels-V2, an autoregressive diffusion-forcing video model aimed at infinite-length film generation, with 720P I2V and DF variants, video extension, and start/end frame control. |
| [zai-org/CogVLM](https://github.com/zai-org/CogVLM) | 6.7k | Python | Open-weights vision-language models CogVLM and CogAgent, with web demo, CLI, finetuning code, and an OpenAI-compatible Vision endpoint. CogAgent adds 1120×1120 GUI-grounded reasoning for screen-agent use cases. The repo notes CogVLM2 as the recommended successor. |
| [salesforce/BLIP](https://github.com/salesforce/BLIP) | 5.7k | Jupyter Notebook | Original PyTorch code for the BLIP vision-language pretraining paper (image captioning, VQA, image-text retrieval, NLVR2). The repo is officially deprecated in favor of Salesforce LAVIS. |
| [lyuwenyu/RT-DETR](https://github.com/lyuwenyu/RT-DETR) | 5.1k | Python | Official PaddlePaddle and PyTorch implementations of CVPR 2024 RT-DETR and RT-DETRv2, real-time DETR-based object detectors that match or beat YOLO at comparable speeds. Pretrained weights on COCO and Objects365 plus deployment notes for ONNX/TensorRT/OpenVINO. |
| [Deci-AI/super-gradients](https://github.com/Deci-AI/super-gradients) | 5.0k | Jupyter Notebook | Training library for production-ready vision models including the YOLO-NAS and YOLO-NAS-POSE architectures, with pretrained checkpoints and recipes for classification, detection, segmentation, and pose. Models export cleanly to TensorRT and OpenVINO. |
| [nateraw/stable-diffusion-videos](https://github.com/nateraw/stable-diffusion-videos) | 4.7k | Python | Generates videos with Stable Diffusion by interpolating through the latent space between text prompts, with optional audio-driven interpolation that syncs morphs to a beat. Ships as a pip package with example scripts and a Colab. |
| [POSTECH-CVLab/PyTorch-StudioGAN](https://github.com/POSTECH-CVLab/PyTorch-StudioGAN) | 3.5k | Python | PyTorch library benchmarking and providing reference implementations of GAN architectures (BigGAN-Deep, StyleGAN-XL, etc.) plus comparison points from auto-regressive and diffusion models for conditional/unconditional image synthesis. Ships pretrained checkpoints, configs, and a unified evaluation suite. |
| [roboflow/trackers](https://github.com/roboflow/trackers) | 3.4k | Python | Modular Apache-2.0 reimplementations of leading multi-object trackers (SORT, ByteTrack, OC-SORT) that you bolt onto any detector, plus a CLI and a benchmark harness with HOTA scores on MOT17/SportsMOT/SoccerNet/DanceTrack. |
| [eladrich/pixel2style2pixel](https://github.com/eladrich/pixel2style2pixel) | 3.3k | Jupyter Notebook | Official implementation of the CVPR 2021 pixel2style2pixel (pSp) framework, a StyleGAN encoder that maps images directly into W+ latent space for tasks like inversion, frontalization, sketch/segmap-to-face, and super-resolution. |
| [IDEA-Research/T-Rex](https://github.com/IDEA-Research/T-Rex) | 2.7k | Python | Demo and API client code for ECCV 2024 T-Rex2, an open-set object detector driven by text and visual prompts (point, box, or example image). Inference itself runs through the hosted DeepDataSpace cloud API. |
| [zai-org/CogVLM2](https://github.com/zai-org/CogVLM2) | 2.4k | Python | Next-generation CogVLM series built on Llama-3-8B, supporting 8K context, 1344×1344 image input, English/Chinese chat, an Int4 16GB-VRAM build, and a video-understanding variant (CogVLM2-Video) for clips up to a minute. |
| [Janspiry/Palette-Image-to-Image-Diffusion-Models](https://github.com/Janspiry/Palette-Image-to-Image-Diffusion-Models) | 1.8k | Python | Unofficial PyTorch reimplementation of Google's Palette image-to-image diffusion paper, with training/inference for inpainting, uncropping, and colorization on CelebA-HQ and Places2. Includes DDP, EMA, and FID/IS metrics. |
| [pix2pixzero/pix2pix-zero](https://github.com/pix2pixzero/pix2pix-zero) | 1.1k | Python | Authors' diffusers-based reimplementation of SIGGRAPH 2023 pix2pix-zero: training-free, prompt-free zero-shot image-to-image editing on top of Stable Diffusion that preserves input structure via cross-attention guidance. Includes CLI and Gradio demo. |
| [ceruleandeep/ComfyUI-LLaVA-Captioner](https://github.com/ceruleandeep/ComfyUI-LLaVA-Captioner) | 143 | Python | ComfyUI custom node that runs LLaVA (or BakLLaVA / Obsidian / ShareGPT4) locally via llama-cpp-python so you can ask natural-language questions about images — captions, tag lists, presence-of-object, etc. — without an external API. |
| [ahmedm0ssad/person-tracker-sort](https://github.com/ahmedm0ssad/person-tracker-sort) | 23 | Python | Small reference project that combines YOLOv12 person detection with the SORT tracker and draws smoothed movement trails in OpenCV. CLI flags expose tracker tuning, fade effects, and model size. |

</details>

## Time Series

Forecasting and time-series modeling.

#### [influxdata/influxdb](https://github.com/influxdata/influxdb)

⭐ 31.5k · 🦀 Rust · 📜 Apache-2.0 · 🟢 Active

> InfluxDB 3 Core is a Rust-based time-series database with a diskless architecture on object storage (S3/Azure/GCP/local), Parquet persistence, an embedded Python plugin VM, and SQL/InfluxQL/FlightSQL query support. Geared at metrics, IoT, and real-time analytics rather than LLM workloads.

`actively-maintained` `production-ready`

🔗 [influxdata.com](https://influxdata.com)

#### [timescale/timescaledb](https://github.com/timescale/timescaledb)

⭐ 22.5k · 🇨 C · 🟢 Active

> Postgres extension that adds hypertables, columnstore compression, and analytical query optimizations for time-series and real-time analytics workloads. Speaks plain PostgreSQL, so existing tooling and clients work unchanged.

`actively-maintained` `production-ready`

🔗 [www.tigerdata.com](https://www.tigerdata.com/)

#### [facebook/prophet](https://github.com/facebook/prophet)

⭐ 20.1k · 🐍 Python · 📜 MIT · 🟢 Active

> Facebook's classic forecasting tool for time series with strong seasonality and several seasons of history, using an additive model with non-linear trends, holidays, and yearly/weekly/daily components. Available in R and Python; robust to missing data and outliers.

`library` `production-ready`

🔗 [facebook.github.io](https://facebook.github.io/prophet)

#### [google-research/timesfm](https://github.com/google-research/timesfm)

⭐ 18.7k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Google Research's pretrained decoder-only foundation model for time-series forecasting, with checkpoints on Hugging Face. Latest 2.5 release uses 200M parameters, supports 16k context, includes a quantile head, and ships LoRA fine-tuning examples.

`library` `actively-maintained`

🔗 [research.google](https://research.google/blog/a-decoder-only-foundation-model-for-time-series-forecasting/)

#### [thuml/Time-Series-Library](https://github.com/thuml/Time-Series-Library)

⭐ 12.1k · 🐍 Python · 📜 MIT · 🟢 Active

> A research-focused PyTorch codebase from Tsinghua that bundles many deep time-series model implementations (TimeXer, Mamba, etc.) and unified scripts for forecasting, imputation, anomaly detection, and classification. Maintainers note new development has slowed; baselines remain valid but newer benchmarks are recommended.

`library`

<details>
<summary>Show 4 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [ourownstory/neural_prophet](https://github.com/ourownstory/neural_prophet) | 4.3k | Python | A PyTorch-based forecasting framework inspired by Facebook Prophet and AR-Net, combining neural networks with traditional decomposable time-series components. Designed for interpretability and iterative human-in-the-loop model building rather than out-of-the-box accuracy. |
| [stumpy-dev/stumpy](https://github.com/stumpy-dev/stumpy) | 4.1k | Python | A Python library for computing the matrix profile efficiently using Numba and Dask, enabling motif/anomaly discovery, pattern matching, and time-series mining at scale. NumFOCUS-affiliated with 100% test coverage. |
| [Nixtla/nixtla](https://github.com/Nixtla/nixtla) | 3.9k | Jupyter Notebook | The Python SDK for TimeGPT, Nixtla's hosted pretrained transformer for zero-shot forecasting and anomaly detection across domains. Supports fine-tuning, exogenous variables, multiple-series forecasting, prediction intervals, and Snowflake deployment. |
| [mahnoor-shahid/nilm_analyzer](https://github.com/mahnoor-shahid/nilm_analyzer) | 41 | Python | A Python package using Dask DataFrames to load and preprocess public Non-Intrusive Load Monitoring (NILM) datasets, with helpers for resampling, normalization, and threshold-based activation extraction. Aimed at energy-disaggregation research workflows. |

</details>

## AutoML

Automated model search and tuning.

#### [shankarpandala/lazypredict](https://github.com/shankarpandala/lazypredict)

⭐ 3.3k · 🐍 Python · 📜 MIT · 🟢 Active

> Helper that fits 40+ scikit-learn classifiers/regressors (and 20+ time-series forecasters including ETS, ARIMA, XGBoost, LSTM, and TimesFM) on a dataset with no tuning so you can quickly compare baselines. Includes optional MLflow tracking and GPU acceleration.

`library` `actively-maintained`

---

[← all groups](../README.md) · _last refreshed 2026-04-27_
