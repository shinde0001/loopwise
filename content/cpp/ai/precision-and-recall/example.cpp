#include <iostream>
#include <iomanip>
#include <vector>

struct Counts {
    int right_alarms = 0;
    int false_alarms = 0;
    int missed = 0;
};

Counts test(const std::vector<float>& x, const std::vector<int>& y, float threshold) {
    Counts c;
    for (std::size_t i = 0; i < x.size(); ++i) {
        int p = x[i] > threshold;
        if (p == 1 && y[i] == 1) {
            ++c.right_alarms;
        } else if (p == 1) {
            ++c.false_alarms;
        } else if (y[i] == 1) {
            ++c.missed;
        }
    }
    return c;
}

int main() {
    const std::vector<float> x{29, 30, 31, 30, 33, 36, 38, 41, 44, 30, 32, 35, 39, 47, 52, 29};
    const std::vector<int> y{0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0};
    const std::vector<float> thresholds{34.5f, 40.5f, 45.5f};
    for (float threshold : thresholds) {
        Counts c = test(x, y, threshold);
        int alarms = c.right_alarms + c.false_alarms;
        int faults = c.right_alarms + c.missed;
        float precision = static_cast<float>(c.right_alarms) / alarms;
        float recall = static_cast<float>(c.right_alarms) / faults;
        std::cout << std::fixed << "above " << std::setprecision(1) << threshold << ": " << alarms << " alarms, precision " << std::setprecision(2) << precision << ", recall " << recall << "\n";
    }
    return 0;
}
