#include <cmath>
#include <iomanip>
#include <iostream>

int main() {
    float biggest = 0;
    int levels = 0;
    int n = 0;
    std::cin >> biggest >> levels >> n;
    float step = biggest / levels;
    std::cout << std::fixed << std::setprecision(2);
    for (int i = 0; i < n; i++) {
        float w = 0;
        std::cin >> w;
        int stored = static_cast<int>(std::round(w / step));
        std::cout << w << " -> " << stored << " -> " << stored * step << "\n";
    }
    return 0;
}
