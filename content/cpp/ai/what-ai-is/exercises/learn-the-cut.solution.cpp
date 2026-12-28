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
    for (int cut = 2; cut <= 25; ++cut) {
        if (mistakes(x, y, cut) < mistakes(x, y, best)) {
            best = cut;
        }
    }
    std::cout << "cut " << best << ", " << mistakes(x, y, best) << " wrong\n";
    return 0;
}
