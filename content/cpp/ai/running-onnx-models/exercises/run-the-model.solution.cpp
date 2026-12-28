#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>

struct Node {
    std::string op;
    std::vector<double> weights;
    std::vector<double> biases;
};

struct Model {
    std::size_t inputs = 0;
    std::vector<Node> nodes;
};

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

std::vector<double> dense(const Node& node, const std::vector<double>& x) {
    std::vector<double> y(node.biases);
    for (std::size_t o = 0; o < y.size(); ++o) {
        for (std::size_t i = 0; i < x.size(); ++i) {
            y[o] += node.weights[o * x.size() + i] * x[i];
        }
    }
    return y;
}

// Runs the model, and gives the answer line or the reason for a refusal.
std::string answer(const Model& model, std::vector<double> x) {
    for (const Node& node : model.nodes) {
        if (node.op != "dense" && node.op != "relu" && node.op != "softmax") {
            return "refused: unknown step " + node.op;
        }
    }
    if (x.size() != model.inputs) {
        return "refused: the model needs " + std::to_string(model.inputs) + " numbers, got " +
               std::to_string(x.size());
    }
    for (const Node& node : model.nodes) {
        if (node.op == "dense") {
            x = dense(node, x);
        } else if (node.op == "relu") {
            for (double& v : x) {
                v = std::max(v, 0.0);
            }
        } else {
            double biggest = *std::max_element(x.begin(), x.end());
            double total = 0;
            for (double& v : x) {
                v = std::exp(v - biggest);
                total += v;
            }
            for (double& v : x) {
                v /= total;
            }
        }
    }
    std::ostringstream line;
    line << std::fixed << std::setprecision(3) << "clear " << x[0] << " ice " << x[1];
    return line.str();
}

int main() {
    Model model = read_model(std::cin);
    std::vector<double> picture;
    double value = 0;
    while (std::cin >> value) {
        picture.push_back(value);
    }
    std::cout << answer(model, picture) << "\n";
    return 0;
}
