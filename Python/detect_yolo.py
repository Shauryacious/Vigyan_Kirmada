# python/detect_yolo.py
from ultralytics import YOLO
import cv2
import cvzone
import math
import sys
import os

# Load YOLO model
model = YOLO("../Yolo-Weights/yolov8l.pt")

# Class names for the detected objects
classNames = ["person", "bicycle", "car", "motorbike", "aeroplane", "bus", "train", "truck", 
              "boat", "traffic light", "fire hydrant", "stop sign", "parking meter", "bench", 
              "bird", "cat", "dog", "horse", "sheep", "cow", "elephant", "bear", "zebra", 
              "giraffe", "backpack", "umbrella", "handbag", "tie", "suitcase", "frisbee", 
              "skis", "snowboard", "sports ball", "kite", "baseball bat", "baseball glove", 
              "skateboard", "surfboard", "tennis racket", "bottle", "wine glass", "cup", 
              "fork", "knife", "spoon", "bowl", "banana", "apple", "sandwich", "orange", 
              "broccoli", "carrot", "hot dog", "pizza", "donut", "cake", "chair", "sofa", 
              "potted plant", "bed", "dining table", "toilet", "TV monitor", "laptop", 
              "mouse", "remote", "keyboard", "cell phone", "microwave", "oven", "toaster", 
              "sink", "refrigerator", "book", "clock", "vase", "scissors", "teddy bear", 
              "hair dryer", "toothbrush"]

# Get the image path from the command line argument
image_path = sys.argv[1]

if not os.path.exists(image_path):
    print(f"Error: File {image_path} not found.")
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
        # Confidence score
        conf = math.ceil((box.conf[0] * 100)) / 100

        # Class name
        cls = int(box.cls[0])
        label = f'{classNames[cls]} {conf}'

        detected_objects.append(label)

# Print detected objects to stdout
print(detected_objects)
