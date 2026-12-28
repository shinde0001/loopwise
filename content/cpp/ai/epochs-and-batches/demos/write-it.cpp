#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <span>
#include <string>

constexpr int inputs = 25;
constexpr int hidden_size = 6;
constexpr int outputs = 3;
constexpr int picture_count = 6;

struct Picture {
    std::string pixels;
    int label;
};

const std::array<Picture, picture_count> pictures = {{
    {".###." "#...#" "#...#" "#...#" ".###.", 0},
    {"..#.." ".##.." "..#.." "..#.." ".###.", 1},
    {"#####" "....#" "...#." "..#.." "..#..", 7},
    {".##.." "#..#." "#..#." "#..#." ".##..", 0},
    {"..#.." "..#.." "..#.." "..#.." ".###.", 1},
    {"####." "...#." "..#.." ".#..." ".#...", 7},
}};
const std::array<int, outputs> labels = {0, 1, 7};

struct Network {
    std::array<std::array<float, inputs>, hidden_size> hidden_weights{};
    std::array<float, hidden_size> hidden_bias{};
    std::array<std::array<float, hidden_size>, outputs> output_weights{};
    std::array<float, outputs> output_bias{};
    std::array<float, inputs> x{};
    std::array<float, hidden_size> hidden{};
    std::array<float, outputs> p{};
};

unsigned seed = 1;
float random_weight() {
    seed = seed * 1103515245u + 12345u;
    return static_cast<float>((seed >> 16) & 0x7fff) / 32768.0f - 0.5f;
}

float neuron(std::span<const float> weights, float bias, std::span<const float> in) {
    float z = bias;
    for (std::size_t j = 0; j < in.size(); j++) {
        z += weights[j] * in[j];
    }
    return 1.0f / (1.0f + std::exp(-z));
}

void forward(Network& net, const std::string& pixels) {
    for (int j = 0; j < inputs; j++) {
        net.x[j] = pixels[j] == '#' ? 1.0f : 0.0f;
    }
    for (int i = 0; i < hidden_size; i++) {
        net.hidden[i] = neuron(net.hidden_weights[i], net.hidden_bias[i], net.x);
    }
    for (int i = 0; i < outputs; i++) {
        net.p[i] = neuron(net.output_weights[i], net.output_bias[i], net.hidden);
    }
}

void move_neuron(std::span<float> weights, float& bias, std::span<const float> in, float step) {
    for (std::size_t j = 0; j < in.size(); j++) {
        weights[j] -= step * in[j];
    }
    bias -= step;
}

void train_step(Network& net, const Picture& picture, float rate) {
    std::array<float, outputs> output_blame{};
    std::array<float, hidden_size> hidden_blame{};
    forward(net, picture.pixels);
    for (int i = 0; i < outputs; i++) {
        float y = labels[i] == picture.label ? 1.0f : 0.0f;
        output_blame[i] = 2 * (net.p[i] - y) / outputs * net.p[i] * (1 - net.p[i]);
    }
    for (int j = 0; j < hidden_size; j++) {
        float sum = 0.0f;
        for (int i = 0; i < outputs; i++) {
            sum += output_blame[i] * net.output_weights[i][j];
        }
        hidden_blame[j] = sum * net.hidden[j] * (1 - net.hidden[j]);
    }
    for (int i = 0; i < outputs; i++) {
        move_neuron(net.output_weights[i], net.output_bias[i], net.hidden, rate * output_blame[i]);
    }
    for (int i = 0; i < hidden_size; i++) {
        move_neuron(net.hidden_weights[i], net.hidden_bias[i], net.x, rate * hidden_blame[i]);
    }
}

int answer(const Network& net) {
    int best = 0;
    for (int i = 1; i < outputs; i++) {
        if (net.p[i] > net.p[best]) {
            best = i;
        }
    }
    return labels[best];
}

void show(Network& net, int epoch) {
    float sum = 0.0f;
    int right = 0;
    for (const Picture& picture : pictures) {
        forward(net, picture.pixels);
        for (int i = 0; i < outputs; i++) {
            float miss = net.p[i] - (labels[i] == picture.label ? 1.0f : 0.0f);
            sum += miss * miss;
        }
        right += answer(net) == picture.label;
    }
    std::cout << "epoch " << std::setw(3) << epoch << ": loss " << sum / (picture_count * outputs)
              << ", right " << right << " of " << picture_count << "\n";
}

const std::array<Picture, 4> fresh = {{
    {"####." "...#." "...#." "..#.." "..#..", 7},
    {"#####" "#...#" "#...#" "#...#" "#####", 0},
    {".#..." "##..." ".#..." ".#..." "###..", 1},
    {"...#." "..##." "...#." "...#." "..###", 1},
}};

int main() {
    int epochs = 200;
    float rate = 1.0f;
    Network net;
    for (auto& row : net.hidden_weights) {
        for (float& w : row) {
            w = random_weight();
        }
    }
    for (auto& row : net.output_weights) {
        for (float& w : row) {
            w = random_weight();
        }
    }
    std::cout << std::fixed << std::setprecision(3);
    show(net, 0);
    for (int epoch = 1; epoch <= epochs; epoch++) {
        for (const Picture& picture : pictures) {
            train_step(net, picture, rate);
        }
    }
    show(net, epochs);
    std::cout << std::setprecision(2);
    for (const Picture& picture : fresh) {
        forward(net, picture.pixels);
        std::cout << "a new " << picture.label << ": outputs " << net.p[0] << " " << net.p[1] << " "
                  << net.p[2] << ", it says " << answer(net) << "\n";
    }
    return 0;
}
