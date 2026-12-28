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
    int faults = 0;
    for (int i = 0; i < n; ++i) {
        if (y[i] == 1) {
            if (faults == 0 || x[i] < lowest) {
                lowest = x[i];
            }
            ++faults;
        }
    }
    int alarms = 0;
    for (float temperature : x) {
        alarms += temperature >= lowest;
    }
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "Alarm from " << lowest << "\n";
    std::cout << "Precision: " << faults << " of " << alarms << "\n";
    return 0;
}
