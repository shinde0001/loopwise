#include <array>
#include <cmath>
#include <iomanip>
#include <iostream>

constexpr int days = 4;

const std::array<float, days> x = {1.0f, 2.0f, 3.0f, 4.0f};
const std::array<float, days> y = {3.0f, 6.0f, 7.0f, 9.0f};

float loss_of(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < days; i++) {
        float miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    return sum / days;
}

int main() {
    float w1 = 0.0f;
    float b1 = 0.0f;
    float w2 = 0.0f;
    float b2 = 0.0f;
    std::cin >> w1 >> b1 >> w2 >> b2;
    float first = loss_of(w1, b1);
    float second = loss_of(w2, b2);
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "first " << first << "\n";
    std::cout << "second " << second << "\n";
    if (std::fabs(first - second) < 0.0001f) {
        std::cout << "best: both\n";
    } else if (first < second) {
        std::cout << "best: first\n";
    } else {
        std::cout << "best: second\n";
    }
    return 0;
}
