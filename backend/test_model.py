import os
import tensorflow as tf

# Model file path
MODEL_PATH = os.path.join(
    "models",
    "DermaScan_AI_Final_Model.keras"
)

# Skin lesion classes
CLASS_NAMES = [
    "akiec",
    "bcc",
    "bkl",
    "df",
    "mel",
    "nv",
    "vasc"
]

print("===================================")
print("DERMASCAN AI - MODEL LOADING TEST")
print("===================================")

# Check model file
if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(
        f"Model file not found: {MODEL_PATH}"
    )

print("\nModel file found successfully.")

# Load trained model
model = tf.keras.models.load_model(MODEL_PATH)

print("\nModel loaded successfully!")

print("\nModel Information")
print("-----------------------------")
print("Input Shape:", model.input_shape)
print("Output Shape:", model.output_shape)
print("Total Parameters:", model.count_params())

print("\nSupported Classes:")
for index, class_name in enumerate(CLASS_NAMES):
    print(f"{index}: {class_name}")

print("\n===================================")
print("DERMASCAN AI MODEL READY")
print("===================================")