import cv2
import json
import argparse
from ultralytics import YOLO

# Load YOLO model
model = YOLO("Yolo-Weights/yolov8l.pt")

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

# Set up argument parser
parser = argparse.ArgumentParser(description='Detect objects in an image using YOLO.')
parser.add_argument('image_path', type=str, help='Path to the image file with extension (e.g., image.jpg)')

args = parser.parse_args()
image_path = args.image_path

# Load the image
frame = cv2.imread(image_path)
if frame is None:
    print(json.dumps({"error": "Could not open image file"}))
    exit(1)

# Run YOLO model on the image (suppress unnecessary output)
results = model(frame, verbose=False)

# Process the results
detected_objects = []
for r in results:
    boxes = r.boxes
    for box in boxes:
        # Class name
        cls = int(box.cls[0])
        class_name = classNames[cls]

        # Get the bounding box coordinates
        x1, y1, x2, y2 = map(int, box.xyxy[0])

        # Create a dictionary for the detected object
        detected_objects.append({
            "class_name": class_name,
            "bounding_box": {"x1": x1, "y1": y1, "x2": x2, "y2": y2}
        })

# Output the results in JSON format
output_json = json.dumps(detected_objects, indent=4)
print(output_json)

# Optionally, show the image with detections (uncomment if needed)
# for obj in detected_objects:
#     box = obj["bounding_box"]
#     cv2.rectangle(frame, (box["x1"], box["y1"]), (box["x2"], box["y2"]), (0, 255, 0), 2)
#     cv2.putText(frame, obj["class_name"], (box["x1"], box["y1"] - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)
# cv2.imshow('YOLO Detection', frame)
# cv2.waitKey(0)
# cv2.destroyAllWindows()
