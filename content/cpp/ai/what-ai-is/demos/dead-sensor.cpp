#include <iostream>

int main() {
    const int cut = 9;
    const int dead_sensor_reading = 0;
    const int p = dead_sensor_reading < cut ? 1 : 0;
    std::cout << "shake " << dead_sensor_reading << ", the rule says: " << (p == 1 ? "fine" : "needs check") << "\n";
    return 0;
}
