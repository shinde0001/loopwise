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
    // Refuse a step that is not dense, relu or softmax:  refused: unknown step NAME
    // Refuse a picture of the wrong size:  refused: the model needs N numbers, got M
    // Then run the steps in order, and give  clear 0.002 ice 0.998  (three digits).
    // dense(node, x) is ready for you. A relu sets negative numbers to 0.
    // A softmax subtracts the biggest number, takes exp, and divides by the total.
    return "the model has " + std::to_string(model.nodes.size()) + " steps and the picture " +
           std::to_string(x.size()) + " numbers";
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
