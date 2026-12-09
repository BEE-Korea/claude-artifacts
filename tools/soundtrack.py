#!/usr/bin/env python3
"""모션 영상의 소리 — 내레이션 + 배경음악(직접 합성) + 효과음 → 한 개의 wav.

    python3 tools/soundtrack.py <render 가 남긴 out.mp4.json> <내레이션 폴더 audio/<이름>/<lang>> <out.wav>

- 배경음악: 저작권 걱정 없는 직접 합성(C–G–Am–F 잔잔한 패드 + 피아노풍 아르페지오 + 베이스, 76 BPM).
  내레이션이 나오는 동안 저절로 작아진다(더킹). 끝 장면에서 다시 올라오고 천천히 사라진다.
- 효과음: 화면 엔진이 남긴 표지(cues: pop·whoosh·swipe·type·sparkle·rise·tick·boom)를 따라 합성.
- 내레이션: 장면마다 scenes[].narr 초에 놓는다.
- 마지막에 ffmpeg loudnorm 으로 -16 LUFS 에 맞춘다(유튜브·카톡에서 소리 크기가 들쭉날쭉하지 않게).
"""
import json
import os
import subprocess
import sys

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter, sosfilt

SR = 48000
RNG = np.random.default_rng(7)  # 매번 같은 소리 (결정적)
PULSE = os.environ.get('MUSIC_PULSE') == '1'   # 가벼운 박자 층
BPM = float(os.environ.get('MUSIC_BPM', '76'))


def note(n):  # MIDI → Hz
    return 440.0 * 2 ** ((n - 69) / 12)


def env_adsr(n, a, r):
    e = np.ones(n)
    na, nr = min(n, int(a * SR)), min(n, int(r * SR))
    if na: e[:na] = np.linspace(0, 1, na) ** 2
    if nr: e[-nr:] *= np.linspace(1, 0, nr) ** 2
    return e


def pad_voice(freq, n, detune):
    t = np.arange(n) / SR
    out = np.zeros(n)
    for d in (-detune, 0, detune):
        f = freq * (1 + d)
        ph = RNG.uniform(0, 2 * np.pi)
        for h in range(1, 7):  # 부드러운 톱니 (고음 줄임)
            out += np.sin(2 * np.pi * f * h * t + ph * h) / (h ** 1.6)
    return out / 3


def pluck(freq, dur=1.6, vel=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    w = np.sin(2 * np.pi * freq * t) + .35 * np.sin(4 * np.pi * freq * t) * np.exp(-t * 6) + .12 * np.sin(6 * np.pi * freq * t) * np.exp(-t * 9)
    e = np.exp(-t / .55) * np.minimum(1, t / .004)
    return w * e * vel


def reverb(x, wet=.28):
    """Schroeder 잔향 (콤 4 + 올패스 2)."""
    y = np.zeros_like(x)
    for d, g in ((1557, .84), (1617, .83), (1491, .85), (1422, .86)):
        d = int(d * SR / 44100)
        a = np.zeros(d + 1); a[0] = 1; a[d] = -g
        y += lfilter([1], a, x)
    y /= 4
    for d, g in ((225, .5), (556, .5)):
        d = int(d * SR / 44100)
        b = np.zeros(d + 1); b[0] = -g; b[d] = 1
        a = np.zeros(d + 1); a[0] = 1; a[d] = -g
        y = lfilter(b, a, y)
    return x * (1 - wet) + y * wet


def music(total):
    n = int(total * SR)
    L, R = np.zeros(n), np.zeros(n)
    beat = 60 / BPM
    chord_len = beat * 8
    prog = [(48, [60, 64, 67, 72]), (43, [59, 62, 67, 71]), (45, [57, 60, 64, 69]), (41, [57, 60, 65, 69]),
            (48, [60, 64, 67, 72]), (43, [59, 62, 67, 71]), (41, [57, 60, 65, 69]), (43, [59, 62, 67, 74])]
    k, t0 = 0, 0.0
    while t0 < total:
        root, tones = prog[k % len(prog)]
        i0 = int(t0 * SR)
        m = min(n - i0, int((chord_len + 1.6) * SR))  # 다음 화음과 겹쳐 부드럽게
        if m <= 0: break
        e = env_adsr(m, 1.4, 1.8)
        for j, tn in enumerate(tones):
            v = pad_voice(note(tn), m, .004) * e * .055
            pan = .35 + .3 * (j / 3)
            L[i0:i0 + m] += v * (1 - pan) * 2
            R[i0:i0 + m] += v * pan * 2
        tt = np.arange(m) / SR  # 베이스
        b = np.sin(2 * np.pi * note(root - 12) * tt) * e * .16
        L[i0:i0 + m] += b; R[i0:i0 + m] += b
        if t0 >= beat * 8:  # 아르페지오는 두 번째 화음부터
            pat = [0, 1, 2, 3, 2, 1, 2, 3]
            for s in range(16):
                ts = t0 + s * beat / 2
                if ts >= total: break
                tn = tones[pat[s % 8]] + 12
                p = pluck(note(tn), vel=.10 * (1 if s % 4 == 0 else .7) * (1 + RNG.uniform(-.1, .1)))
                a0 = int(ts * SR); a1 = min(n, a0 + len(p))
                pan = .5 + .25 * np.sin(s)
                L[a0:a1] += p[:a1 - a0] * (1 - pan) * 2
                R[a0:a1] += p[:a1 - a0] * pan * 2
        if PULSE:  # 가벼운 박자감(12/2 갈라디아서 쇼츠 합의 — 흔들림·킥 없이 낮은 플럭과 작은 틱만)
            for s2 in range(16):
                ts = t0 + s2 * beat / 2
                if ts >= total: break
                a0 = int(ts * SR)
                if s2 % 2 == 0:
                    p = pluck(note(root), 0.5, .09)
                else:
                    n2 = int(.03 * SR); tt2 = np.arange(n2) / SR
                    p = bp_noise(n2, 5000, 9000) * np.exp(-tt2 / .008) * .05
                a1 = min(n, a0 + len(p))
                L[a0:a1] += p[:a1 - a0]; R[a0:a1] += p[:a1 - a0]
        t0 += chord_len; k += 1
    lp = butter(2, 5200, 'low', fs=SR, output='sos')
    L, R = sosfilt(lp, L), sosfilt(lp, R)
    return reverb(L), reverb(R)


def bp_noise(n, lo, hi):
    sos = butter(2, [lo, hi], 'band', fs=SR, output='sos')
    return sosfilt(sos, RNG.standard_normal(n))


def sfx(kind):
    if kind == 'pop':
        n = int(.12 * SR); t = np.arange(n) / SR
        f = 950 - 450 * (t / t[-1])
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .035) * .22
    if kind in ('whoosh', 'swipe'):
        d = .55 if kind == 'whoosh' else .28
        n = int(d * SR); x = np.linspace(0, 1, n)
        return bp_noise(n, 500 if kind == 'whoosh' else 1500, 4500 if kind == 'whoosh' else 7000) * np.sin(np.pi * x) ** 2 * (.10 if kind == 'whoosh' else .06)
    if kind in ('type', 'sparkle', 'rise'):
        notes = {'type': [84], 'sparkle': [84, 88, 91, 96, 100], 'rise': [72, 79]}[kind]
        out = np.zeros(int(2.0 * SR))
        for i, m in enumerate(notes):
            p = pluck(note(m), 1.2, .05 if kind == 'type' else .07)
            a = int(i * .07 * SR); out[a:a + len(p)] += p[:len(out) - a]
        if kind == 'rise':
            n = int(.7 * SR); t = np.arange(n) / SR
            out[:n] += np.sin(2 * np.pi * np.cumsum(260 + 700 * (t / t[-1]) ** 2) / SR) * np.sin(np.pi * t / t[-1]) * .035
        return out
    if kind == 'tick':
        n = int(.03 * SR); t = np.arange(n) / SR
        return np.sin(2 * np.pi * 2200 * t) * np.exp(-t / .006) * .10
    if kind == 'boom':
        n = int(2.2 * SR); t = np.arange(n) / SR
        # 12/9 관리자 「중간에 갑자기 소리가 커지거나」 → .35 → .2 · 꼬리 .7 → .5초 · 시작을 .03초로 부드럽게
        return (np.sin(2 * np.pi * 55 * t) * np.exp(-t / .5) * .2 + bp_noise(n, 80, 900) * np.exp(-t / .3) * .03) * np.minimum(1, t / .03)
    return np.zeros(1)


def main():
    meta_p, narr_dir, out = sys.argv[1:4]
    meta = json.load(open(meta_p))
    total = meta['duration'] + .3
    n = int(total * SR)
    # 내레이션
    voice = np.zeros(n)
    for s in meta['scenes']:
        p = os.path.join(narr_dir, f"{s['id']}.wav")
        if not os.path.exists(p): continue
        sr, v = wavfile.read(p)
        v = v.astype(np.float64) / 32768
        v = v / (np.sqrt(np.mean(v ** 2)) + 1e-9) * .12  # 장면마다 같은 크기로
        a = int(s['narr'] * SR); b = min(n, a + len(v))
        voice[a:b] += v[:b - a]
    # 더킹 곡선: 말소리가 있으면 음악을 줄인다
    act = (np.abs(voice) > .01).astype(float)
    win = int(.4 * SR)  # 낱말 사이 짧은 쉼은 이어 본다
    act = np.convolve(act, np.ones(win) / win, 'same') > .05
    duck = np.where(act, .32, 1.0)
    # 말 사이 짧은 쉼에 음악이 확 올라와 「갑자기 커진다」(12/9 관리자) → 다시 올라오는 데 약 3초 · 쉼에서도 .7 까지만
    duck = np.where(act, .32, .7)
    duck = lfilter([1 - .999992], [1, -.999992], duck - .7) + .7
    duck = np.minimum(duck, np.where(act, .32, .7))  # 말 시작 때는 바로 줄인다
    mL, mR = music(total)
    fade_in = np.minimum(1, np.arange(n) / (1.5 * SR))
    fade_out = np.clip((total - np.arange(n) / SR) / 3.0, 0, 1)
    g = .9 * duck * fade_in * fade_out
    for c in meta['cues']:  # 'break' = 그 순간 앞 0.35초 음악을 비운다(답 직전 정적)
        if c['k'] == 'break':
            a0, a1 = int(max(0, c['t'] - .35) * SR), int(c['t'] * SR)
            g[a0:a1] *= np.linspace(1, 0, a1 - a0) ** 4 if a1 > a0 else 1
            b1 = min(n, a1 + int(1.2 * SR))  # 뚝 끊겼다 바로 돌아오지 않게 1.2초에 걸쳐 다시 올린다(12/9 「끊어지는 것」)
            g[a1:b1] *= np.linspace(0, 1, b1 - a1) ** 2
    L = mL[:n] * g + voice
    R = mR[:n] * g + voice
    # 효과음
    for c in meta['cues']:
        x = sfx(c['k']) * (.8 if c['k'] in ('type',) else 1)
        a = int(c['t'] * SR); b = min(n, a + len(x))
        if a >= n: continue
        pan = .5 + .15 * np.sin(c['t'] * 3)
        L[a:b] += x[:b - a] * (1 - pan) * 2
        R[a:b] += x[:b - a] * pan * 2
    st = np.stack([L, R], 1)
    st /= max(1.0, np.abs(st).max() / .95)
    raw = out + '.raw.wav'
    wavfile.write(raw, SR, (st * 32767).astype(np.int16))
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), out], check=True)
    os.unlink(raw)
    print(f'완료: {out} ({total:.1f}초 · 내레이션 {sum(1 for s in meta["scenes"] if os.path.exists(os.path.join(narr_dir, s["id"] + ".wav")))}장면 · 효과음 {len(meta["cues"])}개)')


if __name__ == '__main__':
    main()
