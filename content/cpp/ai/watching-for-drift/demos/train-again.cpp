#include <array>
#include <iomanip>
#include <iostream>

struct Line {
    float weight;
    float bias;
};

float loss(const Line& m, const float* x, const float* y, int n) {
    float sum = 0;
    for (int i = 0; i < n; ++i) {
        float error = m.weight * x[i] + m.bias - y[i];
        sum += error * error;
    }
    return sum / static_cast<float>(n);
}

Line fit(const float* x, const float* y, int n) {
    Line m = {0, 0};
    for (int e = 0; e < 2000; ++e) {
        float slope_w = 0;
        float slope_b = 0;
        for (int i = 0; i < n; ++i) {
            float error = m.weight * x[i] + m.bias - y[i];
            slope_w += 2 * error * x[i] / static_cast<float>(n);
            slope_b += 2 * error / static_cast<float>(n);
        }
        m.weight -= 0.05f * slope_w;
        m.bias -= 0.05f * slope_b;
    }
    return m;
}

int main() {
    // New days with the right answers. The last two are kept back for the test.
    const std::array<float, 6> x = {1, 2, 3, 4, 1.5f, 3.5f};
    const std::array<float, 6> y = {2.2f, 2.9f, 4.1f, 4.9f, 2.4f, 4.6f};
    const Line old_model = {2, 1};
    const Line fresh = fit(x.data(), y.data(), 4);
    float old_loss = loss(old_model, x.data() + 4, y.data() + 4, 2);
    float new_loss = loss(fresh, x.data() + 4, y.data() + 4, 2);
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "old model: p = " << old_model.weight << " * x + " << old_model.bias
              << ", loss on new days " << old_loss << "\n";
    std::cout << "new model: p = " << fresh.weight << " * x + " << fresh.bias
              << ", loss on new days " << new_loss << "\n";
    std::cout << (new_loss < old_loss ? "use the new one, keep the old file" : "keep the old one") << "\n";
    return 0;
}
