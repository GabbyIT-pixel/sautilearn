"""Stand-in for the Piper voice program in tests: writes a short silent WAV."""
import sys, wave
args = sys.argv[1:]
out = args[args.index("--output_file") + 1]
text = sys.stdin.read()
with wave.open(out, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(16000)
    w.writeframes(b"\0\0" * 1600 * max(1, len(text.split())))
