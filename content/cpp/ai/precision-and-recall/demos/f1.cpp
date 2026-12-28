#include <iostream>
#include <iomanip>

float f1(float precision, float recall) {
    return 2.0f * precision * recall / (precision + recall);
}

int main() {
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "0.75 and 0.75: mean " << (0.75f + 0.75f) / 2 << ", F1 " << f1(0.75f, 0.75f) << "\n";
    std::cout << "0.50 and 1.00: mean " << (0.50f + 1.00f) / 2 << ", F1 " << f1(0.50f, 1.00f) << "\n";
    std::cout << "0.02 and 1.00: mean " << (0.02f + 1.00f) / 2 << ", F1 " << f1(0.02f, 1.00f) << "\n";
    return 0;
}
