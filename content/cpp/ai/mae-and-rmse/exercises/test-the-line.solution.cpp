#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    float weight = 0.0f;
    float bias = 0.0f;
    int n = 0;
    std::cin >> weight >> bias >> n;
    float plain = 0.0f;
    float squared = 0.0f;
    for (int i = 0; i < n; ++i) {
        float x = 0.0f;
        float y = 0.0f;
        std::cin >> x >> y;
        float miss = weight * x + bias - y;
        plain += std::abs(miss);
        squared += miss * miss;
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "MAE: " << plain / n << "\n";
    std::cout << "RMSE: " << std::sqrt(squared / n) << "\n";
    return 0;
}
