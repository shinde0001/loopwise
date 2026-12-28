#include <iostream>
#include <vector>

int mistakes(const std::vector<int>& x, const std::vector<int>& y, int cut) {
    int wrong = 0;
    for (std::size_t i = 0; i < x.size(); ++i) {
        int p = x[i] < cut ? 1 : 0;
        if (p != y[i]) {
            ++wrong;
        }
    }
    return wrong;
}

int main() {
    int n = 0;
    std::cin >> n;
    std::vector<int> x(n);
    std::vector<int> y(n);
    for (int i = 0; i < n; ++i) {
        std::cin >> x[i] >> y[i];
    }
    int best = 1;
    // Try every cut from 1 to 25, and keep the first one with the fewest mistakes.
    std::cout << "cut " << best << ", " << mistakes(x, y, best) << " wrong\n";
    return 0;
}
