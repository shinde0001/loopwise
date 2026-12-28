#include <iostream>
#include <iomanip>

int main() {
    int n = 0;
    float threshold = 0.0f;
    std::cin >> n >> threshold;
    int alarms = 0;
    int faults = 0;
    int both = 0;
    for (int i = 0; i < n; ++i) {
        float x = 0.0f;
        int y = 0;
        std::cin >> x >> y;
        // Count the alarms, the faults, and the minutes that are both.
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "Precision: " << static_cast<float>(both) / alarms << "\n";
    std::cout << "Recall: " << static_cast<float>(both) / faults << "\n";
    return 0;
}
