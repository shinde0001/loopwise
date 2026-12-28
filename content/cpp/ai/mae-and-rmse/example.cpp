#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

float predict(float x) {
    return 2.0f * x + 1.0f;
}

float mae(const std::vector<float>& x, const std::vector<float>& y, std::size_t n) {
    float sum = 0.0f;
    for (std::size_t i = 0; i < n; ++i) {
        sum += std::abs(predict(x[i]) - y[i]);
    }
    return sum / n;
}

float rmse(const std::vector<float>& x, const std::vector<float>& y, std::size_t n) {
    float sum = 0.0f;
    for (std::size_t i = 0; i < n; ++i) {
        float miss = predict(x[i]) - y[i];
        sum += miss * miss;
    }
    return std::sqrt(sum / n);
}

int main() {
    const std::vector<float> x{1, 2, 3, 4, 5};
    const std::vector<float> y{3, 6, 7, 9, 15};
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "first four days: MAE " << mae(x, y, 4) << ", RMSE " << rmse(x, y, 4) << "\n";
    std::cout << "all five days:   MAE " << mae(x, y, 5) << ", RMSE " << rmse(x, y, 5) << "\n";
    return 0;
}
