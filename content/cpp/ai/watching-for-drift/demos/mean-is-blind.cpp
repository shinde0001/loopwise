#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

void show(const std::string& name, const std::vector<float>& v) {
    float mean = 0;
    for (float value : v) {
        mean += value / static_cast<float>(v.size());
    }
    float sum = 0;
    for (float value : v) {
        sum += (value - mean) * (value - mean);
    }
    std::cout << name << " mean " << mean << ", spread " << std::sqrt(sum / static_cast<float>(v.size())) << "\n";
}

int main() {
    std::cout << std::fixed << std::setprecision(0);
    show("training:", {240, 260, 240, 260});
    show("now:     ", {100, 400, 100, 400});
    return 0;
}
