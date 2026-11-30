#!/bin/bash

set -eo pipefail

sudo apt-get update && sudo apt-get install -y uv libcairo2 libcairo2-dev libpango-1.0-0 libpango1.0-dev ffmpeg texlive-latex-base texlive-latex-recommended texlive-latex-extra
curl -Lf https://astral.sh/uv/install.sh | bash
uv sync
uv run manim checkhealth
