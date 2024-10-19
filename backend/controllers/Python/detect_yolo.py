# python/detect_yolo.py
from ultralytics import YOLO
import cv2
import math
import sys
import os
import json
from class_names import classNames  # Import classNames from the new file

# Load YOLO model
model = YOLO("Yolo-Weights/yolov8l.pt")

# Get the image path from the command line argument
image_path = sys.argv[1]

if not os.path.exists(image_path):
    print(json.dumps({"error": f"File {image_path} not found."}))
    sys.exit(1)

# Load the image
img = cv2.imread(image_path)

# Run YOLO model on the image
results = model(img, stream=True)

detected_objects = []

# Loop through results
for r in results:
    boxes = r.boxes
    for box in boxes:
        # Class name
        cls = int(box.cls[0])
        detected_objects.append(classNames[cls])

# Return detected objects as JSON
print(json.dumps({"detected_objects": detected_objects}))
