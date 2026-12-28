#include <iostream>
#include <iomanip>
#include <vector>

int main() {
    std::vector<int> y{0, 0, 0, 0, 0, 0, 1, 0};
    std::vector<int> p{0, 0, 1, 0, 0, 0, 1, 0};
    int right = 0;
    int lazy_right = 0;
    for (std::size_t i = 0; i < y.size(); ++i) {
        right += p[i] == y[i];
        lazy_right += y[i] == 0;
    }
    std::cout << std::fixed << std::setprecision(3);
    std::cout << "model: " << static_cast<float>(right) / y.size() << "\n";
    std::cout << "lazy:  " << static_cast<float>(lazy_right) / y.size() << "\n";
    return 0;
}
