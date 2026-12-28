#include <iostream>
#include <iomanip>
#include <vector>

int main() {
    std::vector<int> y{0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0};
    int right_alarms = 0;
    int faults = 0;
    for (int label : y) {
        int p = 1;
        right_alarms += p == 1 && label == 1;
        faults += label;
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "recall " << static_cast<float>(right_alarms) / faults << ", precision " << right_alarms / 20.0f << "\n";
    return 0;
}
