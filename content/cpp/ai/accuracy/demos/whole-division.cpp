#include <iostream>
#include <iomanip>

int main() {
    int right = 98;
    int n = 100;
    float wrong_way = right / n;
    float good_way = static_cast<float>(right) / n;
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "right / n:                     " << wrong_way << "\n";
    std::cout << "static_cast<float>(right) / n: " << good_way << "\n";
    return 0;
}
