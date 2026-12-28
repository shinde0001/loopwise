#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    std::vector<float> x{1.5f, 2.5f, 3.5f, 4.5f};
    std::vector<float> y{4, 7, 8, 9};
    float train_mean = 6.0f;
    float line = 0.0f;
    float lazy = 0.0f;
    for (std::size_t i = 0; i < x.size(); ++i) {
        line += std::abs(2.0f * x[i] + 1.0f - y[i]);
        lazy += std::abs(train_mean - y[i]);
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "line: MAE " << line / 4 << " minutes\n";
    std::cout << "lazy: MAE " << lazy / 4 << " minutes\n";
    return 0;
}
