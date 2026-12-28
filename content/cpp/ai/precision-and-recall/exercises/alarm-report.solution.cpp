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
        int p = x > threshold;
        alarms += p;
        faults += y;
        both += p && y;
    }
    std::cout << std::fixed << std::setprecision(2);
    if (alarms == 0) {
        std::cout << "Precision: no alarms\n";
    } else {
        std::cout << "Precision: " << static_cast<float>(both) / alarms << "\n";
    }
    if (faults == 0) {
        std::cout << "Recall: no faults\n";
    } else {
        std::cout << "Recall: " << static_cast<float>(both) / faults << "\n";
    }
    return 0;
}
