#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

constexpr std::size_t days = 12;
using Series = std::array<float, days>;

const Series train_x{1.03f, 1.41f, 2.12f, 2.42f, 3.06f, 3.68f, 4.01f, 4.36f, 4.93f, 5.23f, 5.71f, 6.12f};
const Series train_y{3.3f, 5.1f, 7.6f, 4.7f, 4.6f, 9.0f, 9.5f, 10.0f, 10.5f, 10.5f, 13.7f, 13.3f};
const Series valid_x{1.49f, 1.92f, 2.40f, 3.11f, 3.44f, 3.97f, 4.31f, 4.74f, 5.08f, 5.42f, 5.78f, 6.47f};
const Series valid_y{5.6f, 3.5f, 6.7f, 6.4f, 8.6f, 9.5f, 8.7f, 9.7f, 11.9f, 11.9f, 11.8f, 15.2f};

float predict(float x, int k) {
    std::array<bool, days> used{};
    float sum = 0.0f;
    for (int round = 0; round < k; ++round) {
        int best = -1;
        for (std::size_t i = 0; i < days; ++i) {
            if (!used[i] && (best < 0 || std::abs(train_x[i] - x) < std::abs(train_x[best] - x))) {
                best = static_cast<int>(i);
            }
        }
        used[best] = true;
        sum += train_y[best];
    }
    return sum / k;
}

float loss(const Series& x, const Series& y, int k) {
    float sum = 0.0f;
    for (std::size_t i = 0; i < days; ++i) {
        float miss = predict(x[i], k) - y[i];
        sum += miss * miss;
    }
    return sum / days;
}

int main() {
    const std::array<int, 6> tries{12, 8, 5, 3, 2, 1};
    std::cout << std::fixed << std::setprecision(2);
    std::cout << " k  training  validation\n";
    for (int k : tries) {
        std::cout << std::setw(2) << k << std::setw(10) << loss(train_x, train_y, k) << std::setw(12) << loss(valid_x, valid_y, k) << "\n";
    }
    return 0;
}
