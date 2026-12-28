#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    const std::vector<float> train_x = {1, 2, 3, 4};
    const std::vector<float> train_y = {3.4f, 4.7f, 7.3f, 8.8f};
    const std::vector<float> check_x = {1.5f, 3.5f};
    const std::vector<float> check_y = {4.1f, 7.9f};

    const float rate = 0.05f;
    const int epochs = 50;
    float weight = 0;
    float bias = 0;

    for (int e = 0; e < epochs; ++e) {
        float slope_w = 0;
        float slope_b = 0;
        for (std::size_t i = 0; i < train_x.size(); ++i) {
            float error = weight * train_x[i] + bias - train_y[i];
            slope_w += 2 * error * train_x[i] / 4;
            slope_b += 2 * error / 4;
        }
        weight -= rate * slope_w;
        bias -= rate * slope_b;
    }

    float sum = 0;
    for (std::size_t i = 0; i < check_x.size(); ++i) {
        float error = weight * check_x[i] + bias - check_y[i];
        sum += error * error;
    }
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "rate " << rate << ", " << epochs << " epochs: p = " << weight << " * x + " << bias << "\n";
    std::cout << "validation loss " << sum / 2 << "\n";
    return 0;
}
