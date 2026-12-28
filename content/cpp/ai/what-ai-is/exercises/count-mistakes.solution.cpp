#include <iostream>
#include <vector>

// The user types a cut, the number of examples n, and then n pairs: the shake x and the label y.
// A prediction is 1 (fine) if x is below the cut, otherwise 0 (needs check).
// Print how many predictions differ from the label, like "1 of 2 wrong".
int main() {
    int cut = 0;
    int n = 0;
    std::cin >> cut >> n;
    std::vector<int> x(n);
    std::vector<int> y(n);
    for (int i = 0; i < n; ++i) {
        std::cin >> x[i] >> y[i];
    }
    int wrong = 0;
    for (int i = 0; i < n; ++i) {
        int p = x[i] < cut ? 1 : 0;
        if (p != y[i]) {
            ++wrong;
        }
    }
    std::cout << wrong << " of " << n << " wrong\n";
    return 0;
}
