#include <iostream>
#include <vector>

int main() {
    // Two technicians typed the shake in two different units.
    const std::vector<double> shakes{12.0, 11.0, 1300.0, 9.0};
    double sum = 0.0;
    for (double s : shakes) {
        sum += s;
    }
    std::cout << "mean shake: " << sum / static_cast<double>(shakes.size()) << "\n";
    std::cout << "mean without the odd one: " << (sum - 1300.0) / 3.0 << "\n";
    return 0;
}
