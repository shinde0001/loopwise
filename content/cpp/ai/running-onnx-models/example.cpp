#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

struct Node {
    std::string op;
    std::vector<float> weights;
    std::vector<float> biases;
};

struct Model {
    std::size_t inputs = 0;
    std::vector<Node> nodes;
};

const std::string kFile = R"(input 4
dense 3
 0 0 1 1   -0.5
 1 1 0 0   -0.5
 -1 -1 1 1  0
relu
dense 2
 -2 1.5 -1   1
  3 -1 2    -1
softmax
picture
)";

Model read_model(std::istream& in) {
    Model model;
    std::string word;
    in >> word >> model.inputs;
    std::size_t width = model.inputs;
    while (in >> word && word != "picture") {
        Node node;
        node.op = word;
        if (word == "dense") {
            std::size_t outputs = 0;
            in >> outputs;
            node.weights.resize(outputs * width);
            node.biases.resize(outputs);
            for (std::size_t o = 0; o < outputs; ++o) {
                for (std::size_t i = 0; i < width; ++i) {
                    in >> node.weights[o * width + i];
                }
                in >> node.biases[o];
            }
            width = outputs;
        }
        model.nodes.push_back(node);
    }
    return model;
}

std::vector<float> run(const Model& model, std::vector<float> x) {
    for (const Node& node : model.nodes) {
        if (node.op == "dense") {
            std::vector<float> y(node.biases);
            for (std::size_t o = 0; o < y.size(); ++o) {
                for (std::size_t i = 0; i < x.size(); ++i) {
                    y[o] += node.weights[o * x.size() + i] * x[i];
                }
            }
            x = y;
        } else if (node.op == "relu") {
            for (float& v : x) {
                v = std::max(v, 0.0f);
            }
        } else if (node.op == "softmax") {
            float biggest = *std::max_element(x.begin(), x.end());
            float total = 0;
            for (float& v : x) {
                v = std::exp(v - biggest);
                total += v;
            }
            for (float& v : x) {
                v /= total;
            }
        }
    }
    return x;
}

int main() {
    std::istringstream file(kFile);
    Model model = read_model(file);
    std::cout << "nodes: " << model.nodes.size() << ", inputs: " << model.inputs << "\n";

    std::vector<float> frosty{0.3f, 0.4f, 0.9f, 0.8f};
    std::vector<float> clear{0.6f, 0.7f, 0.2f, 0.3f};
    std::cout << std::fixed << std::setprecision(3);
    for (const std::vector<float>& picture : {frosty, clear}) {
        std::vector<float> answer = run(model, picture);
        std::cout << "clear " << answer[0] << "  ice " << answer[1] << "\n";
    }
    return 0;
}
