# Usage: python3 tools/desparkle.py img.webp [r0 b0 r1 b1]
# Hides a Canva sparkle mark near the bottom-right corner. The search box is given in pixels in from the
# right / up from the bottom (default 80 85 10 15 -> W-80..W-10, H-85..H-15). Inside it, pixels clearly
# lighter than the box's median are taken as the sparkle, grown a little, and inpainted (OpenCV Telea).
# Saves in place and writes a 3x zoom of the corner to /home/claude/scratch/corner.png for checking.
import sys
import cv2, numpy as np
p = sys.argv[1]
r0, b0, r1, b1 = (int(v) for v in sys.argv[2:6]) if len(sys.argv) >= 6 else (80, 85, 10, 15)
img = cv2.imread(p); H, W = img.shape[:2]
x0, y0, x1, y1 = W - r0, H - b0, W - r1, H - b1
box = img[y0:y1, x0:x1]
grey = cv2.cvtColor(box, cv2.COLOR_BGR2GRAY).astype(int)
m = (grey > np.median(grey) + 12).astype(np.uint8) * 255
m = cv2.dilate(m, np.ones((5, 5), np.uint8))
mask = np.zeros((H, W), np.uint8); mask[y0:y1, x0:x1] = m
out = cv2.inpaint(img, mask, 6, cv2.INPAINT_TELEA)
cv2.imwrite(p, out, [cv2.IMWRITE_WEBP_QUALITY, 86])
z = out[H - 100:H, W - 150:W]; cv2.imwrite('/home/claude/scratch/corner.png', cv2.resize(z, (450, 300)))
print('patched', p, int((m > 0).sum()), 'px')
