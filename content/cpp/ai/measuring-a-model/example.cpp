#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Counts {
    std::size_t parameters = 0;
    std::size_t multiply_adds = 0;
};

// A model is a list of sizes: 64 numbers come in, the first layer makes 32, and so on.
Counts by_formula(const std::vector<std::size_t>& sizes) {
    Counts counts;
    for (std::size_t k = 1; k < sizes.size(); ++k) {
        counts.parameters += sizes[k - 1] * sizes[k] + sizes[k];
        counts.multiply_adds += sizes[k - 1] * sizes[k];
    }
    return counts;
}

// Runs the model for real, and counts every weight made and every multiplication done.
Counts by_running(const std::vector<std::size_t>& sizes) {
    Counts counts;
    std::vector<float> x(sizes[0], 0.5f);
    for (std::size_t k = 1; k < sizes.size(); ++k) {
        std::vector<float> weights(sizes[k - 1] * sizes[k], 0.01f);
        std::vector<float> biases(sizes[k], 0.0f);
        counts.parameters += weights.size() + biases.size();
        std::vector<float> y(biases);
        for (std::size_t o = 0; o < sizes[k]; ++o) {
            for (std::size_t i = 0; i < sizes[k - 1]; ++i) {
                y[o] += weights[o * sizes[k - 1] + i] * x[i];
                ++counts.multiply_adds;
            }
        }
        x = y;
    }
    return counts;
}

// While a layer is computed, its input and its output must both be in memory.
std::size_t working_bytes(const std::vector<std::size_t>& sizes) {
    std::size_t most = 0;
    for (std::size_t k = 1; k < sizes.size(); ++k) {
        most = std::max(most, sizes[k - 1] + sizes[k]);
    }
    return most * sizeof(float);
}

void show(const std::string& name, const std::vector<std::size_t>& sizes) {
    Counts formula = by_formula(sizes);
    Counts running = by_running(sizes);
    bool same = formula.parameters == running.parameters && formula.multiply_adds == running.multiply_adds;
    std::cout << name << "\n";
    std::cout << "  parameters: " << formula.parameters << ", multiply-adds: " << formula.multiply_adds
              << ", the run counted the same: " << (same ? "yes" : "no") << "\n";
    std::cout << "  weights: " << formula.parameters * sizeof(float) << " bytes, working memory: "
              << working_bytes(sizes) << " bytes\n";
}

int main() {
    show("ice-small (4 -> 3 -> 2)", {4, 3, 2});
    show("camera (64 -> 32 -> 16 -> 2)", {64, 32, 16, 2});
    return 0;
}
