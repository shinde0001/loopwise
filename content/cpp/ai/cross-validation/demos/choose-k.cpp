#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

constexpr std::size_t days = 12;
constexpr std::size_t parts = 4;

const std::array<float, days> x{1.03f, 1.41f, 2.12f, 2.42f, 3.06f, 3.68f, 4.01f, 4.36f, 4.93f, 5.23f, 5.71f, 6.12f};
const std::array<float, days> y{3.3f, 5.1f, 7.6f, 4.7f, 4.6f, 9.0f, 9.5f, 10.0f, 10.5f, 10.5f, 13.7f, 13.3f};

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
    std::cout << std::fixed << std::setprecision(2);
    for (int k = 1; k <= 6; ++k) {
        float mean = 0.0f;
        float smallest = part_loss(k, 0);
        float largest = smallest;
        for (std::size_t part = 0; part < parts; ++part) {
            float loss = part_loss(k, part);
            mean += loss / parts;
            smallest = std::fmin(smallest, loss);
            largest = std::fmax(largest, loss);
        }
        std::cout << "k = " << k << ": mean " << mean << ", from " << smallest << " to " << largest << "\n";
    }
    return 0;
}
