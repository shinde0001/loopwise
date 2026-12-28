#include <iostream>
#include <iomanip>

int main() {
    int right_alarms = 0;
    int false_alarms = 0;
    int missed = 0;
    std::cin >> right_alarms >> false_alarms >> missed;
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "Precision: " << static_cast<float>(right_alarms) / (right_alarms + false_alarms) << "\n";
    std::cout << "Recall: " << static_cast<float>(right_alarms) / (right_alarms + missed) << "\n";
    return 0;
}
