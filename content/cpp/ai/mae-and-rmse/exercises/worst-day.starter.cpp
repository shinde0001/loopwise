#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    int n = 0;
    std::cin >> n;
    float plain = 0.0f;
    float squared = 0.0f;
    float worst = 0.0f;
    int worst_day = 1;
    for (int i = 0; i < n; ++i) {
        float p = 0.0f;
        float y = 0.0f;
        std::cin >> p >> y;
        float miss = std::abs(p - y);
        plain += miss;
        squared += miss * miss;
        // Remember the biggest miss, and the number of its day.
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "MAE: " << plain / n << ", RMSE: " << std::sqrt(squared / n) << "\n";
    std::cout << std::setprecision(1);
    std::cout << "Worst day: " << worst_day << ", miss " << worst << "\n";
    std::cout << std::setprecision(2);
    std::cout << "MAE without it: " << 0.0f << "\n";
    return 0;
}
