#include <iostream>
#include <iomanip>
#include <vector>

int main() {
    int n = 0;
    std::cin >> n;
    std::vector<float> x(n, 0.0f);
    std::vector<int> y(n, 0);
    for (int i = 0; i < n; ++i) {
        std::cin >> x[i] >> y[i];
    }
    float lowest = 0.0f;
    // Find the lowest temperature of a fault. Then count the alarms at or above it.
    int alarms = 0;
    int faults = 0;
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "Alarm from " << lowest << "\n";
    std::cout << "Precision: " << faults << " of " << alarms << "\n";
    return 0;
}
