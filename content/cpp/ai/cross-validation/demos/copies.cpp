#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

constexpr std::size_t days = 24;
constexpr std::size_t parts = 4;

const std::array<float, 12> first_x{1.03f, 1.41f, 2.12f, 2.42f, 3.06f, 3.68f, 4.01f, 4.36f, 4.93f, 5.23f, 5.71f, 6.12f};
const std::array<float, 12> first_y{3.3f, 5.1f, 7.6f, 4.7f, 4.6f, 9.0f, 9.5f, 10.0f, 10.5f, 10.5f, 13.7f, 13.3f};

std::array<float, days> x{};
std::array<float, days> y{};

float predict(float wanted, int k, std::size_t test_part) {
    std::array<bool, days> used{};
    float sum = 0.0f;
    for (int round = 0; round < k; ++round) {
        int best = -1;
        for (std::size_t i = 0; i < days; ++i) {
            if (i % parts == test_part || used[i]) {
                continue;
            }
            if (best < 0 || std::abs(x[i] - wanted) < std::abs(x[best] - wanted)) {
                best = static_cast<int>(i);
            }
        }
        used[best] = true;
        sum += y[best];
    }
    return sum / k;
}

float part_loss(int k, std::size_t test_part) {
    float sum = 0.0f;
    int count = 0;
    for (std::size_t i = 0; i < days; ++i) {
        if (i % parts == test_part) {
            float miss = predict(x[i], k, test_part) - y[i];
            sum += miss * miss;
            ++count;
        }
    }
    return sum / count;
}

int main() {
    for (std::size_t i = 0; i < days; ++i) {
        x[i] = first_x[i / 2];
        y[i] = first_y[i / 2];
    }
    float mean = 0.0f;
    for (std::size_t part = 0; part < parts; ++part) {
        mean += part_loss(1, part) / parts;
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "every day stored twice, k = 1: mean loss " << mean << "\n";
    return 0;
}
