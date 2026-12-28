#include <cmath>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    std::vector<float> miss{0, 0, 0, 4};
    float roots = 0.0f;
    float squares = 0.0f;
    for (float m : miss) {
        roots += std::sqrt(m * m);
        squares += m * m;
    }
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "root of each day, then the mean: " << roots / 4 << "\n";
    std::cout << "mean first, then one root:       " << std::sqrt(squares / 4) << "\n";
    return 0;
}
