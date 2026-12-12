"""Run from video/ after rendering retry-silent.mp4 in Remotion."""
from pathlib import Path
import json, subprocess, textwrap

out = Path('../public/films')
lines = json.loads(Path('lines.json').read_text())
# Boundaries in the pauses of Penny's master take, in script order.
cuts = [0,23.42,29.61,35.02,39.51,43.5,48.13,52.81,56.82,60.69,65.62,69.72,73.79,77.27,80.88,84.65,88.13,93.75,97.43,103.05,106.57,111.24,114.29,117.95,121.82,127.5,131.42,135.82,139.3,143.76,149.28]
assert len(cuts)==len(lines)+1

def stamp(s):
    return f'00:00:{s:06.3f}'

def ff(*args):
    subprocess.run(['ffmpeg','-loglevel','error','-y',*args],check=True)

for (key,text),start,end in zip(lines.items(),cuts,cuts[1:]):
    retry=key=='retry'
    source='retry-silent.mp4' if retry else f'vhs/{key}.mp4'
    duration=24 if retry else max(end-start+.45,float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',source])))
    Path('out').mkdir(exist_ok=True)
    dest=str(Path('out')/key)
    ff('-i',source,'-ss',str(start),'-t',str(end-start),'-i','penny.mp3','-map','0:v','-map','1:a','-af','apad','-t',str(duration),
       *(['-c:v','copy'] if retry else ['-vf','tpad=stop_mode=clone:stop_duration=10','-c:v','libx264','-crf','16','-pix_fmt','yuv420p']),
       '-c:a','aac','-b:a','128k','-movflags','+faststart',dest+'.mp4')
    ff('-ss',str(2 if retry else duration-.55),'-i',dest+'.mp4','-frames:v','1','-q:v','2',str(out/key)+'.jpg')
    if retry:
        parts=['You asked for three retries.','So why does the code say five?', 'Start with recall.', 'Two prompts touched the upload file.', 'Take the latest step hash.', 'Now use show.', 'You asked for two more attempts.', 'Codex says it set the limit to five.', 'Check the diff.', 'There’s the edit, from three retries to five.', text[-1]]
        assert ' '.join(parts)==' '.join(text)
        times=[0,2.14,4.72,6.27,8.69,10.53,12.16,14.15,16.76,17.92,21.15,23.42]
    else:
        parts=[text]
        times=[0,end-start]
    vtt='WEBVTT\n\n'
    for phrase,a,b in zip(parts,times,times[1:]):
        vtt+=f'{stamp(a)} --> {stamp(b)}\n{textwrap.fill(phrase,42)}\n\n'
    ((out if retry else Path('../public/vhs'))/(key+'.vtt')).write_text(vtt)
