#include <array>
#include <cstdint>
#include <iomanip>
#include <iostream>

constexpr std::size_t days = 12;
constexpr std::size_t inputs = 10;
using Row = std::array<float, inputs>;
using Table = std::array<Row, days>;
using Labels = std::array<float, days>;

struct Generator {
    std::uint32_t seed = 1;
    float next() {
        seed = seed * 1103515245u + 12345u;
        return ((seed >> 16) & 0x7fff) / 32768.0f - 0.5f;
    }
};

void make_days(Generator& random, Table& x, Labels& y) {
    for (std::size_t i = 0; i < days; ++i) {
        for (std::size_t j = 0; j < inputs; ++j) {
            x[i][j] = 2.0f * random.next();
        }
        y[i] = 2.0f * x[i][0] + 1.0f + 2.0f * random.next();
    }
}

float predict(const Row& x, const Row& weights, float bias) {
    float z = bias;
    for (std::size_t j = 0; j < inputs; ++j) {
        z += weights[j] * x[j];
    }
    return z;
}

float loss(const Table& x, const Labels& y, const Row& weights, float bias) {
    float sum = 0.0f;
    for (std::size_t i = 0; i < days; ++i) {
        float miss = predict(x[i], weights, bias) - y[i];
        sum += miss * miss;
    }
    return sum / days;
}

int main() {
    Generator random;
    Table train_x{};
    Table valid_x{};
    Labels train_y{};
    Labels valid_y{};
    Row weights{};
    float bias = 0.0f;
    make_days(random, train_x, train_y);
    make_days(random, valid_x, valid_y);
    std::cout << std::fixed << std::setprecision(3);
    for (int epoch = 0; epoch <= 3000; ++epoch) {
        if (epoch == 0 || epoch == 10 || epoch == 30 || epoch == 100 || epoch == 300 || epoch == 1000 || epoch == 3000) {
            std::cout << "epoch " << std::setw(4) << epoch << ": training " << loss(train_x, train_y, weights, bias)
                      << ", validation " << loss(valid_x, valid_y, weights, bias) << "\n";
        }
        for (std::size_t i = 0; i < days; ++i) {
            float miss = predict(train_x[i], weights, bias) - train_y[i];
            for (std::size_t j = 0; j < inputs; ++j) {
                weights[j] -= 0.05f * miss * train_x[i][j];
            }
            bias -= 0.05f * miss;
        }
    }
    return 0;
}
