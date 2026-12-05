import rembg
from PIL import Image, ImageEnhance, ImageFilter
import numpy as np

# Load image
img = Image.open('public/rohit.webp').convert('RGBA')

# Remove background
nobg = rembg.remove(img)

# Separate RGB and Alpha
rgb = nobg.convert('RGB')
alpha = nobg.split()[3]

# Convert RGB to Grayscale (Cinematic monochrome with high contrast and sharp detail)
r, g, b = rgb.split()
gray_np = 0.299 * np.array(r, dtype=np.float32) + 0.587 * np.array(g, dtype=np.float32) + 0.114 * np.array(b, dtype=np.float32)

gray_img = Image.fromarray(np.uint8(gray_np))

# Contrast boost
enhancer_c = ImageEnhance.Contrast(gray_img)
gray_contrast = enhancer_c.enhance(1.3)

# Sharpness boost
enhancer_s = ImageEnhance.Sharpness(gray_contrast)
gray_sharp = enhancer_s.enhance(1.5)

# Brightness adjustment for crisp highlights
enhancer_b = ImageEnhance.Brightness(gray_sharp)
gray_final = enhancer_b.enhance(1.05)

# Merge back with transparent background alpha channel
final_nobg = Image.merge('RGBA', (gray_final, gray_final, gray_final, alpha))
final_nobg.save('public/rohit_nobg.webp')
print('Successfully generated public/rohit_nobg.webp!')
