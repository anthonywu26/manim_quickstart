
# Manim Quickstart

## Setup

### Option 1:
- Create an account on [Github](https://github.com/signup). Click on `☰` in the top left and select `Codespaces`. Select the `Blank` template.
- Optional step: You may find the default AI suggestions annoying. If you wish to turn them off then click `Ctrl-P` or `Cmd-P` and type `>Preferences: Open User Settings`. Search for `Inline Suggest` and disable any features you don't want.
- Open the `terminal` (`Ctrl-J` or `Cmd-J`). Run the following commands:
    ```bash
        git clone https://github.com/anthonywu26/manim_quickstart.git
        cd manim_quickstart
        ./setup.sh
    ```
    *Note: The script does not install anything on your computer. The Github codespace runs entirely on a container in the cloud.*
    
    After running the script you should see:
    ```bash
        Manim Community v0.22.1

        Python executable: ...

        Checking whether your installation of Manim Community is healthy...
        - Checking whether manim is on your PATH ... PASSED
        - Checking whether the executable belongs to manim ... PASSED
        - Checking whether latex is available ... PASSED
        - Checking whether dvisvgm is available ... PASSED

        No problems detected, your installation seems healthy!
        Would you like to render and preview a test scene? [y/N]:
    ```
    If you do not see this, something went wrong. Please get in touch with us on Teams so we can figure out your setup before the workshop.
- Click on the `Extensions` tab (`Ctrl-Shift-X` or `Cmd-Shift-X`). Search for `Manim Sideview`, by Rickaym. Click `Install`.
- Refresh the page. Click `Ctrl-P` or `Cmd-P` and type `>Python: Select Interpreter`. Select `./manim_quickstart/.venv/bin/python`.

**You're all set! See you at the workshop.**

### Option 2:
- Install the following dependencies: [python](https://www.python.org/downloads/), [uv](https://docs.astral.sh/uv/getting-started/installation/), [cairo](https://www.cairographics.org/download/), pango, [FFmpeg](https://www.ffmpeg.org/download.html), [Latex](https://www.latex-project.org/get/).
- To sync the `manim_quickstart` project, run:
    ```bash
        git clone https://github.com/anthonywu26/manim_quickstart.git
        cd manim_quickstart
        uv sync
        uv run manim checkhealth
    ```
    Ignore ./setup.sh as this is written specifically for the Ubuntu container that Github codespaces uses.

- *Sidenote - If you want to create a new manim project from scratch inside an empty folder, you would instead run:*
    ```bash
        uv init
        uv add manim
        uv run manim checkhealth
    ```
    For more details, see [installation instructions](https://docs.manim.community/en/stable/installation/uv.html).

## Rendering an animation:

- Let's say you create an animation in the file `main.py`. To render it into an animation run:
    ```bash
        uv run manim -p main.py
    ```
    The rendered video is saved into the directory `./media`.
- [Manim Sideview](https://marketplace.visualstudio.com/items?itemName=Rickaym.manim-sideview) is a vscode extension that automates rendering every time you save your file. This gives you instant feedback without needing to go back and forth between the terminal and the media directory.

## Learning resources:
- [Manim Docs: Quickstart](https://docs.manim.community/en/stable/tutorials/quickstart.html)
- [Manim Docs: Reference Manual](https://docs.manim.community/en/stable/reference.html)
- [YouTube: Mathematical Animations WITH EASE by Benjamin Hackl](https://www.youtube.com/playlist?list=PLsMrDyoG1sZm6-jIUQCgN3BVyEVOZz3LQ) (highly recommended!)
