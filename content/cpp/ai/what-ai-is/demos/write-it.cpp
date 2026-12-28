#include <iostream>
#include <string>
#include <vector>

int main() {
    const std::vector<int> x{5, 7, 6, 8, 12, 11, 14, 12};
    const std::vector<int> y{1, 1, 1, 1, 0, 0, 0, 0};
    for (int cut = 5; cut <= 15; ++cut) {
        int wrong = 0;
        for (std::size_t i = 0; i < x.size(); ++i) {
            int p = x[i] < cut ? 1 : 0;
            if (p != y[i]) {
                ++wrong;
            }
        }
        std::cout << "cut " << (cut < 10 ? " " : "") << cut << " " << std::string(wrong, '#') << "\n";
    }
    return 0;
}
