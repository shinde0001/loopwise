#include <iomanip>
#include <iostream>
#include <vector>

struct Day {
    float x;
    float y;
};

int main() {
    const std::vector<Day> train_days = {{1, 3.4f}, {2, 4.7f}, {3, 7.3f}, {4, 8.8f}};
    const std::vector<Day> validation_days = {{1.5f, 4.1f}, {3.5f, 7.9f}};
    const float rate = 0.05f;
    std::cout << std::fixed << std::setprecision(3);
    for (int epochs : {5, 20, 80, 320}) {
        float weight = 0;
        float bias = 0;
        for (int e = 0; e < epochs; ++e) {
            float slope_w = 0;
            float slope_b = 0;
            for (const Day& d : train_days) {
                float error = weight * d.x + bias - d.y;
                slope_w += 2 * error * d.x / 4;
                slope_b += 2 * error / 4;
            }
            weight -= rate * slope_w;
            bias -= rate * slope_b;
        }
        float sum[2] = {0, 0};
        for (const Day& d : train_days) {
            float error = weight * d.x + bias - d.y;
            sum[0] += error * error / 4;
        }
        for (const Day& d : validation_days) {
            float error = weight * d.x + bias - d.y;
            sum[1] += error * error / 2;
        }
        std::cout << std::setw(3) << epochs << " epochs: training loss " << sum[0] << ", validation loss " << sum[1] << "\n";
    }
    return 0;
}
