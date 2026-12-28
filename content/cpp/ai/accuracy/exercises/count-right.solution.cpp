#include <iostream>
#include <iomanip>

int main() {
    int n = 0;
    std::cin >> n;
    int right = 0;
    for (int i = 0; i < n; ++i) {
        int y = 0;
        int p = 0;
        std::cin >> y >> p;
        if (p == y) {
            ++right;
        }
    }
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "Accuracy: " << 100.0f * right / n << "% (" << right << " of " << n << ")\n";
    return 0;
}
