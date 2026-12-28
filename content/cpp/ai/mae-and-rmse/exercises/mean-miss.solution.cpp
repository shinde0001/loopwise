#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    int n = 0;
    std::cin >> n;
    float sum = 0.0f;
    for (int i = 0; i < n; ++i) {
        float p = 0.0f;
        float y = 0.0f;
        std::cin >> p >> y;
        sum += std::abs(p - y);
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "MAE: " << sum / n << " minutes\n";
    return 0;
}
