# backend/t5_infer.py
import sys
import json
from transformers import T5Tokenizer, T5ForConditionalGeneration

# Load once
model_path = '/Users/belal/Desktop/Defence/fine_tuned_model'
# model_path = "cvcroom113cyber/flant5"

tokenizer = T5Tokenizer.from_pretrained(model_path)
model = T5ForConditionalGeneration.from_pretrained(model_path)

# Get question from command line args
question = sys.argv[1]

# Generate answer
input_ids = tokenizer.encode(question, return_tensors="pt")
outputs = model.generate(input_ids, max_length=128)
answer = tokenizer.decode(outputs[0], skip_special_tokens=True)

# Output answer as plain string
print(answer)
