#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    std::vector<float> weights = {3.14f, -1.26f, 0.07f, 12.7f};
    int levels = 127;
    float biggest = 12.7f;
    float step = biggest / levels;
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "step " << step << "\n";
    for (float w : weights) {
        int stored = static_cast<int>(std::round(w / step));
        float back = stored * step;
        std::cout << std::setw(6) << w << " is stored as " << std::setw(4) << stored << " and comes back as "
                  << std::setw(5) << back << "\n";
    }
    return 0;
}
