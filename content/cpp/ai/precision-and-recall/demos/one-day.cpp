#include <iostream>
#include <iomanip>

int main() {
    int right_alarms = 2;
    int false_alarms = 3;
    int missed = 0;
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "alarms that were right: " << right_alarms << " of " << right_alarms + false_alarms
              << " = " << static_cast<float>(right_alarms) / (right_alarms + false_alarms) << "\n";
    std::cout << "faults that were found: " << right_alarms << " of " << right_alarms + missed
              << " = " << static_cast<float>(right_alarms) / (right_alarms + missed) << "\n";
    return 0;
}
