from safetensors import safe_open

one_layer = 0
total = 0
with safe_open("/models/minilm/model.safetensors", "np") as file:
    for name in file.keys():
        if name.endswith("position_ids") or name.startswith("pooler"):
            continue
        size = 1
        for side in file.get_slice(name).get_shape():
            size *= side
        total += size
        if name.startswith("encoder.layer.0."):
            one_layer += size
print("numbers in one layer:", one_layer)
print("numbers used in all: ", total)
