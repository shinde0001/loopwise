#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    int cut = 2.0f - 2.75f;
    float miss = 2.0f - 2.75f;
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "stored in an int:   " << std::abs(cut) << "\n";
    std::cout << "stored in a float:  " << std::abs(miss) << "\n";
    return 0;
}
