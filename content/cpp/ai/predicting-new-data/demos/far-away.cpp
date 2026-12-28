#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    const int low = 100;
    const int high = 400;
    const std::vector<int> visitors = {0, 100, 250, 400, 700, 1000, 2000};
    std::cout << "visitors  line says  seen in training?\n";
    for (int v : visitors) {
        float minutes = 2.0f * static_cast<float>(v) / 100 + 1;
        std::cout << std::setw(8) << v << std::setw(9) << std::fixed << std::setprecision(1) << minutes
                  << " min  " << (v >= low && v <= high ? "yes" : "no") << "\n";
    }
    return 0;
}
