#include <iostream>
#include <vector>

int main() {
    const std::vector<int> x{5, 7, 6, 8, 12, 11, 14, 12};
    const std::vector<int> y{1, 0, 1, 0, 0, 0, 0, 0};
    int best = 1;
    int fewest = 9;
    for (int cut = 1; cut <= 25; ++cut) {
        int wrong = 0;
        for (std::size_t i = 0; i < x.size(); ++i) {
            int p = x[i] < cut ? 1 : 0;
            if (p != y[i]) {
                ++wrong;
            }
        }
        if (wrong < fewest) {
            fewest = wrong;
            best = cut;
        }
    }
    std::cout << "learned: cut " << best << ", mistakes " << fewest << "\n";
    std::cout << "a ride with shake 7, in truth fine: " << (7 < best ? "fine" : "needs check") << "\n";
    return 0;
}
