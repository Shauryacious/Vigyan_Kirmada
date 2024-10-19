# visioniyam/backend/controllers/python/detect_yolo.py
from ultralytics import YOLO
import cv2
import sys
import os
import json
from class_names import classNames

# Load YOLO model
model = YOLO("Yolo-Weights/yolov8l.pt")

# Get the image path from the command line argument
image_path = sys.argv[1]

# Check if the image exists
if not os.path.exists(image_path):
    print(json.dumps({"error": f"File {image_path} not found."}))
    sys.exit(1)

# Load the image
img = cv2.imread(image_path)
if img is None:
    print(json.dumps({"error": "Failed to load the image."}))
    sys.exit(1)

# Run YOLO model on the image and suppress output logs
results = model(img, stream=True, verbose=False)  # verbose=False to suppress logs

detected_objects = []

# Loop through the results and gather detected objects
for r in results:
    boxes = r.boxes
    if boxes:  # Check if any boxes are detected
        for box in boxes:
            cls = int(box.cls[0])  # Get the class ID
            detected_objects.append(classNames[cls])  # Append the class name

# Check if objects were detected, otherwise return an appropriate message
if detected_objects:
    print(json.dumps({"detected_objects": detected_objects}))
else:
    print(json.dumps({"message": "No objects detected."}))
