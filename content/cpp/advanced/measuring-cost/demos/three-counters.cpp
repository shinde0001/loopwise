#include <iostream>
#include <vector>

int main() {
    for (int n : {10, 100, 1000, 10000}) {
        long long one_by_one = 0;
        for (int i = 0; i < n; ++i) {
            ++one_by_one;
        }
        long long halving = 0;
        for (int left = n; left > 1; left /= 2) {
            ++halving;
        }
        long long pairs = 0;
        for (int i = 0; i < n; ++i) {
            for (int j = i + 1; j < n; ++j) {
                ++pairs;
            }
        }
        std::cout << n << ": " << one_by_one << " / " << halving << " / " << pairs << "\n";
    }
    return 0;
}
