#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

struct Row {
    std::array<float, 4> x;
    int label;
};

// 200 fixed test rows. Label 1 means: the visitor stands inside the circle at the gate scanner.
std::vector<Row> make_test_rows() {
    std::uint32_t state = 12345;
    auto next = [&state]() {
        state = state * 1664525u + 1013904223u;
        return (state >> 8) / 16777216.0f;
    };
    std::vector<Row> rows;
    for (int i = 0; i < 600; i++) {
        Row r;
        for (float& a : r.x) {
            a = next();
        }
        float dx = r.x[0] - 0.5f;
        float dy = r.x[1] - 0.5f;
        r.label = dx * dx + dy * dy < 0.09f;
        if (i >= 400) {
            rows.push_back(r);
        }
    }
    return rows;
}

// Per hidden neuron: 4 weights, 1 bias, 1 output weight. At the end: 1 output bias.
const std::vector<float> big = {
    1.2120f, -0.0652f, 1.4702f, 1.3020f, 2.7510f, -10.9499f,
    22.8310f, -6.6275f, 3.8238f, -0.3469f, -3.8005f, 7.8785f,
    15.9454f, 3.9770f, -2.6152f, 0.4778f, -10.7814f, -3.4328f,
    -0.5909f, 14.8597f, 0.1899f, -1.2446f, -10.5957f, -11.8763f,
    -8.7319f, 2.6336f, 6.0800f, -3.3445f, -1.4067f, -4.5046f,
    19.0226f, 1.6520f, 1.1365f, 0.7834f, -15.9126f, -9.1944f,
    10.9285f, 3.9637f, -2.1768f, -2.7431f, -3.0281f, 4.3327f,
    -1.5549f, -16.1554f, -0.0397f, 0.1101f, 5.1397f, -11.7964f,
    -19.2039f};
const std::vector<float> small = {
    -28.1729f, -4.8566f, 3.5513f, -1.6515f, 19.9119f, 13.0531f,
    -7.1746f, -18.2585f, 1.0650f, 0.2809f, 8.4826f, -13.9460f,
    -22.8930f, 17.9019f, -2.0114f, -3.8679f, -0.1726f, -13.1241f,
    -15.8386f};

float score(const std::vector<float>& p, const Row& r) {
    std::size_t hidden = (p.size() - 1) / 6;
    float out = p.back();
    for (std::size_t h = 0; h < hidden; h++) {
        const float* w = &p[h * 6];
        float z = w[4];
        for (int k = 0; k < 4; k++) {
            z += w[k] * r.x[k];
        }
        out += w[5] * std::tanh(z);
    }
    return out;
}

int right(const std::vector<float>& p, const std::vector<Row>& rows) {
    int count = 0;
    for (const Row& r : rows) {
        count += (score(p, r) > 0) == (r.label == 1);
    }
    return count;
}

// Rounds every number to one of 2 * levels + 1 steps between -biggest and +biggest.
std::vector<float> round_weights(std::vector<float> p, int levels) {
    float biggest = 0.0f;
    for (float v : p) {
        biggest = std::max(biggest, std::fabs(v));
    }
    float step = biggest / levels;
    for (float& v : p) {
        v = std::round(v / step) * step;
    }
    return p;
}

int bits_for(int levels) {
    return static_cast<int>(std::ceil(std::log2(2.0 * levels + 1)));
}

void show(const std::string& name, const std::vector<float>& p, int bits, const std::vector<Row>& rows) {
    int bytes = (static_cast<int>(p.size()) * bits + 7) / 8;
    if (bits < 32) {
        bytes += 4;
    }
    std::cout << std::left << std::setw(14) << name << std::right << std::setw(8) << p.size()
              << std::setw(7) << bytes << std::setw(8) << right(p, rows) << "\n";
}

int main() {
    std::vector<Row> rows = make_test_rows();
    std::cout << std::left << std::setw(14) << "model" << std::right << std::setw(8) << "numbers"
              << std::setw(7) << "bytes" << std::setw(8) << "right" << "\n";
    show("big 32 bit", big, 32, rows);
    for (int levels : {127, 31, 7}) {
        int bits = bits_for(levels);
        show("big " + std::to_string(bits) + " bit", round_weights(big, levels), bits, rows);
    }
    show("small 32 bit", small, 32, rows);
    show("small 8 bit", round_weights(small, 127), 8, rows);
    return 0;
}
