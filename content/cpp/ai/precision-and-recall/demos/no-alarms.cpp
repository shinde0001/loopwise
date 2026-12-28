#include <iostream>
#include <iomanip>

void show_precision(int right_alarms, int alarms) {
    if (alarms == 0) {
        std::cout << "precision: no alarms, so there is no answer\n";
        return;
    }
    std::cout << "precision: " << static_cast<float>(right_alarms) / alarms << "\n";
}

int main() {
    std::cout << std::fixed << std::setprecision(2);
    show_precision(3, 4);
    show_precision(0, 5);
    show_precision(0, 0);
    return 0;
}
