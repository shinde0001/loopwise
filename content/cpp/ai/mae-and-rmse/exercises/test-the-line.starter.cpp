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
        // Calculate the miss of this day, then add it to both sums.
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "MAE: " << 0.0f << "\n";
    std::cout << "RMSE: " << 0.0f << "\n";
    return 0;
}
