#include <algorithm>
#include <iostream>

int main() {
    int n = 0;
    std::cin >> n;
    int right = 0;
    int faults = 0;
    int found = 0;
    for (int i = 0; i < n; ++i) {
        int y = 0;
        int p = 0;
        std::cin >> y >> p;
        right += p == y;
        faults += y == 1;
        found += y == 1 && p == 1;
    }
    int lazy = std::max(n - faults, faults);
    std::cout << "Model: " << right << " of " << n << "\n";
    std::cout << "Lazy: " << lazy << " of " << n << "\n";
    std::cout << "Faults found: " << found << " of " << faults << "\n";
    std::cout << (right > lazy ? "Better than lazy" : "Not better than lazy") << "\n";
    return 0;
}
