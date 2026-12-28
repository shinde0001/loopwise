import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { describe, expect, it } from "vitest";
import { runner } from "@/lib/runner";

const site = `${homedir()}/.local/lib/python3.10/site-packages`;
const ok = async (code: string) => {
  const r = await runner.run({ language: "python", code, stdin: "" });
  expect({ status: r.status, stderr: r.stderr }).toEqual({ status: "ok", stderr: "" });
  return r.stdout;
};

describe.skipIf(!existsSync(`${site}/torch`))("deep learning libraries in the sandbox", () => {
  it("trains a line with PyTorch, the same numbers every time", async () => {
    const code = `import torch
torch.manual_seed(0)
x = torch.tensor([[1.0], [2.0], [3.0], [4.0]])
y = 2 * x + 1
model = torch.nn.Linear(1, 1)
opt = torch.optim.SGD(model.parameters(), lr=0.05)
for _ in range(400):
    opt.zero_grad()
    loss = ((model(x) - y) ** 2).mean()
    loss.backward()
    opt.step()
print(f"{model.weight.item():.2f} {model.bias.item():.2f} {torch.cuda.is_available()}")`;
    expect(await ok(code)).toBe("2.00 1.00 False\n");
    expect(await ok(code)).toBe("2.00 1.00 False\n");
  }, 120_000);
  it("finds edges with OpenCV", async () => {
    expect(await ok(`import cv2
import numpy as np
photo = np.zeros((9, 9), np.uint8)
photo[3:6, 3:6] = 200
found, _ = cv2.findContours(photo, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
print(len(found), int(cv2.blur(photo, (3, 3))[4, 4]))`)).toBe("1 200\n");
  }, 60_000);
  it("saves a network as ONNX parts and runs one with onnxruntime", async () => {
    expect(await ok(`import numpy as np
import onnx
import onnxruntime as ort
from onnx import TensorProto, helper
g = helper.make_graph([helper.make_node("MatMul", ["x", "w"], ["y"])], "g",
    [helper.make_tensor_value_info("x", TensorProto.FLOAT, [None, 1])], [helper.make_tensor_value_info("y", TensorProto.FLOAT, [None, 1])],
    [helper.make_tensor("w", TensorProto.FLOAT, [1, 1], [2.0])])
m = helper.make_model(g, opset_imports=[helper.make_opsetid("", 17)], ir_version=9)
onnx.save(m, "m.onnx")
s = ort.InferenceSession("m.onnx", providers=["CPUExecutionProvider"])
print(s.run(None, {"x": np.array([[3.0]], np.float32)})[0].tolist())`)).toBe("[[6.0]]\n");
  }, 60_000);
  it("has the small text model", async () => {
    expect(await ok(`from tokenizers import Tokenizer
from safetensors import safe_open
t = Tokenizer.from_file("/models/minilm/tokenizer.json")
t.no_padding()
print(t.encode("my bike is broken").tokens)
with safe_open("/models/minilm/model.safetensors", "np") as f:
    print(f.get_tensor("embeddings.word_embeddings.weight").shape)`)).toBe("['[CLS]', 'my', 'bike', 'is', 'broken', '[SEP]']\n(30522, 384)\n");
  }, 60_000);
});
