#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <vector>

struct Row {
    std::array<float, 4> x;
    int label;
};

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

int right(const std::vector<float>& p, const std::vector<Row>& rows) {
    std::size_t hidden = (p.size() - 1) / 6;
    int count = 0;
    for (const Row& r : rows) {
        float out = p.back();
        for (std::size_t h = 0; h < hidden; h++) {
            const float* w = &p[h * 6];
            float z = w[4];
            for (int k = 0; k < 4; k++) {
                z += w[k] * r.x[k];
            }
            out += w[5] * std::tanh(z);
        }
        count += (out > 0) == (r.label == 1);
    }
    return count;
}

int main() {
    std::vector<Row> rows = make_test_rows();
    std::vector<float> sizes;
    for (float v : big) {
        sizes.push_back(std::fabs(v));
    }
    std::sort(sizes.begin(), sizes.end());
    for (double fraction : {0.0, 0.1, 0.2, 0.5}) {
        float cut = sizes[static_cast<std::size_t>(fraction * sizes.size())];
        std::vector<float> p = big;
        int zeros = 0;
        for (float& v : p) {
            if (std::fabs(v) < cut) {
                v = 0.0f;
                zeros++;
            }
        }
        std::cout << "remove the smallest " << static_cast<int>(fraction * 100) << "%: " << zeros
                  << " numbers are 0, " << right(p, rows) << " right\n";
    }
    return 0;
}
