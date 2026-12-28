#include <iostream>
#include <iomanip>

int main() {
    int right_alarms = 0;
    int false_alarms = 0;
    int missed = 0;
    std::cin >> right_alarms >> false_alarms >> missed;
    // Which numbers belong below the line?
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "Precision: " << 0.0f << "\n";
    std::cout << "Recall: " << 0.0f << "\n";
    return 0;
}
