"""Audio del reel: melodía suave + clic de ratón en cada toque + tecla por cada letra."""
import json, sys, wave
import numpy as np

SR = 48000
rng = np.random.default_rng(7)
g = json.load(open('eventos_video.json'))
T0 = float(sys.argv[1])          # inicio del video (s, reloj de la grabación)
DUR = float(sys.argv[2])         # duración total del video


def biquad(x, b0, b1, b2, a1, a2):
    y = np.zeros_like(x)
    x1 = x2 = y1 = y2 = 0.0
    for i in range(len(x)):
        v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2
        x2, x1, y2, y1 = x1, x[i], y1, v
        y[i] = v
    return y


def bandpass(x, f, q):
    w = 2 * np.pi * f / SR
    al = np.sin(w) / (2 * q)
    a0 = 1 + al
    return biquad(x, al / a0, 0, -al / a0, -2 * np.cos(w) / a0, (1 - al) / a0)


def lowpass(x, f, q=0.707):
    w = 2 * np.pi * f / SR
    al = np.sin(w) / (2 * q)
    c = np.cos(w)
    a0 = 1 + al
    return biquad(x, (1 - c) / 2 / a0, (1 - c) / a0, (1 - c) / 2 / a0, -2 * c / a0, (1 - al) / a0)


def env(n, ataque, caida):
    t = np.arange(n) / SR
    return np.minimum(1, t / ataque) * np.exp(-t / caida)


# ------------------------------------------------------------- clic de ratón
def clic_simple(gan, f1, f2):
    n = int(0.03 * SR)
    ruido = rng.standard_normal(n)
    a = bandpass(ruido, f1, 2.2) * env(n, 0.0002, 0.0026)
    b = bandpass(ruido, f2, 6.0) * env(n, 0.0003, 0.0045) * 0.6
    golpe = np.sin(2 * np.pi * 480 * np.arange(n) / SR) * env(n, 0.0001, 0.0018) * 0.5
    s = a + b + golpe
    return gan * s / np.abs(s).max()


def clic_raton():
    # pulsar y soltar, el clic de siempre de un ratón de computadora
    abajo = clic_simple(1.0, 3400, 1900)
    arriba = clic_simple(0.55, 4200, 2300)
    sep = int(0.068 * SR)
    s = np.zeros(sep + len(arriba))
    s[:len(abajo)] += abajo
    s[sep:] += arriba
    return s


# ------------------------------------------------------------- tecla
def tecla(espacio=False):
    n = int(0.06 * SR)
    t = np.arange(n) / SR
    ruido = rng.standard_normal(n)
    f = rng.uniform(2300, 3100) if not espacio else 1500
    clac = bandpass(ruido, f, 1.8) * env(n, 0.0002, 0.004)
    cuerpo = bandpass(ruido, rng.uniform(700, 950) if not espacio else 420, 3.0) * env(n, 0.0005, 0.011) * 0.9
    toc = np.sin(2 * np.pi * (rng.uniform(170, 210) if not espacio else 120) * t) * env(n, 0.0004, 0.010) * 0.5
    # tope al volver la tecla
    ret = np.zeros(n)
    k = int(rng.uniform(0.022, 0.03) * SR)
    m = n - k
    ret[k:] = bandpass(rng.standard_normal(m), f * 0.8, 2.0) * env(m, 0.0002, 0.003) * 0.35
    s = clac + cuerpo + toc + ret
    return rng.uniform(0.75, 1.0) * s / np.abs(s).max()


# ------------------------------------------------------------- música
def nota_hz(m):
    return 440 * 2 ** ((m - 69) / 12)


def piano(m, dur, vel):
    """Piano eléctrico suave (aditivo con caída por armónico)."""
    n = int((dur + 1.8) * SR)
    t = np.arange(n) / SR
    f = nota_hz(m)
    s = np.zeros(n)
    for h, (amp, caida) in enumerate([(1, 1.6), (0.42, 0.9), (0.18, 0.55), (0.08, 0.35), (0.035, 0.25)], 1):
        s += amp * np.sin(2 * np.pi * f * h * t * (1 + 0.0004 * h) + 0.3 * h) * np.exp(-t / (caida * (1.4 if m < 60 else 1)))
    # trémolo leve tipo Rhodes y martillo
    s *= 1 + 0.06 * np.sin(2 * np.pi * 4.6 * t)
    s *= np.minimum(1, t / 0.004)
    suelta = np.ones(n)
    k = int(dur * SR)
    suelta[k:] = np.exp(-(t[k:] - dur) / 0.35)
    return vel * s * suelta


def pad(ms, dur):
    n = int((dur + 1.5) * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for m in ms:
        f = nota_hz(m)
        for det in (-0.12, 0.0, 0.11):
            fd = f * 2 ** (det / 12)
            s += np.sin(2 * np.pi * fd * t + rng.uniform(0, 6)) + 0.25 * np.sin(2 * np.pi * 2 * fd * t)
    a = np.minimum(1, t / 0.9) * np.where(t < dur, 1, np.exp(-(t - dur) / 0.6))
    return s * a / (len(ms) * 3)


BPM = 76
neg = 60 / BPM
compas = 4 * neg
# I – vi – IV – V con séptimas (Do mayor, suave y romántico)
acordes = [
    (48, [60, 64, 67, 71]),   # Cmaj7
    (45, [57, 60, 64, 67]),   # Am7
    (41, [57, 60, 64, 65]),   # Fmaj7 (voz cerrada)
    (43, [59, 62, 65, 67]),   # G7
    (48, [60, 64, 67, 71]),
    (40, [59, 64, 67, 71]),   # Em7
    (41, [57, 60, 64, 65]),
    (43, [62, 65, 67, 71]),   # G7sus
]
melodia = [  # (compás, tiempo, nota, duración en negras)
    (0, 2, 76, 1), (0, 3, 79, 1), (1, 0, 76, 1.5), (1, 1.5, 74, 0.5), (1, 2, 72, 2),
    (2, 1, 72, 0.5), (2, 1.5, 74, 0.5), (2, 2, 76, 1), (2, 3, 77, 1), (3, 0, 74, 3),
    (4, 2, 76, 1), (4, 3, 79, 1), (5, 0, 83, 1.5), (5, 1.5, 81, 0.5), (5, 2, 79, 2),
    (6, 1, 77, 0.5), (6, 1.5, 76, 0.5), (6, 2, 74, 1), (6, 3, 72, 1), (7, 0, 74, 2), (7, 2, 71, 2),
]

N = int(DUR * SR) + SR
mus = np.zeros(N)


def poner(buf, s, t):
    i = int(t * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(s))
    buf[i:j] += s[: j - i]


ciclo = len(acordes) * compas
k = 0
while k * compas < DUR + 1:
    raiz, voces = acordes[k % len(acordes)]
    t = k * compas
    vuelta = k // len(acordes)
    poner(mus, piano(raiz, compas * 0.95, 0.30), t)
    poner(mus, piano(raiz + 12, compas * 0.5, 0.10), t + 2 * neg)
    poner(mus, pad(voces, compas), t)
    # arpegio en corcheas
    patron = [0, 1, 2, 3, 2, 1, 2, 3]
    for c, v in enumerate(patron):
        poner(mus, piano(voces[v] + 12 * (c in (3, 7)), neg * 0.9, 0.085 + 0.02 * (c % 2 == 0)), t + c * neg / 2 + 0.006 * rng.standard_normal())
    if vuelta >= 1 or k >= 2:
        for (cp, tb, m, d) in melodia:
            if cp == k % len(acordes):
                poner(mus, piano(m + (12 if vuelta >= 2 else 0) * 0, d * neg * 0.95, 0.17), t + tb * neg + 0.008 * rng.standard_normal())
    k += 1

# reverberación de sala (convolución con cola exponencial)
L = int(2.4 * SR)
tt = np.arange(L) / SR
ir = rng.standard_normal(L) * np.exp(-tt / 0.55)
ir = lowpass(ir, 5200)
ir[0] = 0
ir /= np.sqrt((ir ** 2).sum())
nfft = 1 << int(np.ceil(np.log2(N + L)))
wet = np.fft.irfft(np.fft.rfft(mus, nfft) * np.fft.rfft(ir, nfft), nfft)[:N]
mus = 0.78 * mus + 0.34 * wet
mus = np.tanh(mus * 1.1)  # suaviza picos
mus /= np.abs(mus).max()

# entrada y salida
tg = np.arange(N) / SR
mus *= np.minimum(1, tg / 1.2) * np.clip((DUR - tg) / 3.0, 0, 1)

# ------------------------------------------------------------- efectos
fx = np.zeros(N)
nc = nt = 0
for e in g['eventos']:
    t = e['t'] - T0
    if t < 0 or t > DUR:
        continue
    if e['tipo'] == 'clic':
        poner(fx, clic_raton() * 0.95, t)
        nc += 1
    else:
        poner(fx, tecla(e['tipo'] == 'espacio') * 0.7, t + 0.015)
        nt += 1
# pequeña sala para los efectos, muy seca
fx = fx + 0.06 * np.fft.irfft(np.fft.rfft(fx, nfft) * np.fft.rfft(ir, nfft), nfft)[:N]

mezcla = 0.2 * mus + fx
mezcla = mezcla[: int(DUR * SR)]
pk = np.abs(mezcla).max()
m2 = mezcla * 0.89 / pk
d = int(0.012 * SR)
mus_n = 0.2 * mus[: len(mezcla)] * 0.89 / pk
der = m2.copy()
der[d:] = m2[d:] - 0.18 * mus_n[d:] + 0.18 * mus_n[:-d]
est = np.stack([m2, der], 1)
pcm = (np.clip(est, -1, 1) * 32767).astype('<i2')
with wave.open('audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('clics', nc, 'teclas', nt, 'seg', len(mezcla) / SR)
