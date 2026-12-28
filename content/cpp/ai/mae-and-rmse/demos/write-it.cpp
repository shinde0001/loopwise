#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    std::vector<float> p{3, 5, 7, 9};
    std::vector<float> y{4, 5, 6, 11};
    float plain = 0.0f;
    float squared = 0.0f;
    std::cout << std::fixed << std::setprecision(1);
    for (std::size_t i = 0; i < p.size(); ++i) {
        float miss = p[i] - y[i];
        plain += std::abs(miss);
        squared += miss * miss;
        std::cout << "day " << i + 1 << ": miss " << miss << "\n";
    }
    std::cout << std::setprecision(2);
    std::cout << "MAE " << plain / 4 << "\n";
    std::cout << "RMSE " << std::sqrt(squared / 4) << "\n";
    return 0;
}
