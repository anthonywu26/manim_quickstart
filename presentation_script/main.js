
let current_index = null;
let current_slide = null;
let video;
let display;
let videofile = "video.mp4"

const strat = {
    ppt: {
        update_slide() {
            video.currentTime = current_slide.start_time;
            video.play();
        },
        reach_end() {
            video.pause();
            video.currentTime = current_slide.end_time;
        }
    },
    through: {
        update_slide() {
            video.currentTime = current_slide.start_time;
            video.play();
        },
        reach_end() {
            slide_update(current_index+1)
        }
    },
    roll: {
        update_slide() {
            video.currentTime = current_slide.start_time;
            video.play();
        },
        reach_end() {
            video.currentTime = current_slide.start_time;
        }
    },
}

const slides = [
    slide_make(0, strat.ppt),
    slide_make(2, strat.ppt),
    slide_make(6, strat.ppt),
    slide_make(5.5, strat.ppt),
    slide_make(2, strat.ppt),
    slide_make(1, strat.through),
    slide_make(5.1, strat.roll),
    slide_make(3, strat.ppt),
];

function slide_make(duration, strategy, start_time=null, end_time=null) {
    return {
        duration: duration,
        strategy: strategy,
        start_time: start_time,
        end_time: end_time,
        set_times(start, end) {
            this.start_time = start;
            this.end_time = end;
        }
    }
}

function slide_update(index) {
    if (index < 0 || index >= slides.length) return;
    
    current_index = index;
    display.innerText = `${current_index}/${slides.length-1}`;
    current_slide = slides[current_index];
    current_slide.strategy.update_slide();
}

function slides_absolute_time_compute() {
    let current_time = 0;
    for (let i = 0; i < slides.length; i++) {
        // if absolute start and end times were manually set, then default to the manual settings
        if (slides[i].start_time !== null && slides[i].end_time !== null) {
            slides[i].duration = slides[i].end_time - slides[i].start_time;
            current_time = slides[i].end_time;
            continue;
        } 

        current_slide_duration = slides[i].duration;
        slides[i].set_times(current_time, current_time + current_slide_duration);
        current_time += current_slide_duration;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    slides_absolute_time_compute();

    video = document.getElementById('video-player');
    display = document.getElementById('status');

    video.setAttribute("src", videofile);

    window.addEventListener("keydown", (e) => {
        switch (e.key) {
            case "ArrowLeft":
                slide_update(current_index-1);
                break;
            case "ArrowRight":
                slide_update(current_index+1);
                break;
            default:
                return;
        }
        e.preventDefault(); 
    });

    setInterval(video_updater, 100);

    function video_updater() {
        if (video.paused || current_slide == null) return;

        if (video.currentTime >= current_slide.end_time) {
            current_slide.strategy.reach_end();
        }
    };

    slide_update(0);
    
});
