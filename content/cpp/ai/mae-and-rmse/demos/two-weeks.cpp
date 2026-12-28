#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

void show(const std::string& name, const std::vector<float>& miss) {
    float plain = 0.0f;
    float squared = 0.0f;
    for (float m : miss) {
        plain += std::abs(m);
        squared += m * m;
    }
    std::cout << name << ": MAE " << plain / miss.size() << ", RMSE " << std::sqrt(squared / miss.size()) << "\n";
}

int main() {
    std::cout << std::fixed << std::setprecision(2);
    show("four small misses", {1, 1, 1, 1});
    show("one big miss     ", {0, 0, 0, 4});
    return 0;
}
