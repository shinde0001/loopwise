#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<float, 4> x = {1.0f, 2.0f, 3.0f, 4.0f};
    std::array<float, 4> y = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    float rate = 0.0f;
    std::cin >> weight >> bias >> rate;
    float weight_slope = 0.0f;
    float bias_slope = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        bias_slope += miss;  // Not complete yet. And what about the weight?
    }
    // Divide the slopes here, then move both knobs with the rate.
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "slopes " << weight_slope << " " << bias_slope << "\n";
    std::cout << "now " << weight << " " << bias << "\n";
    return 0;
}
