#include <iostream>

// 1 means fine, 0 means needs check.
// The rule: a shake value below the cut is fine, everything else needs a check.
int predict(int x, int cut) {
    return x < cut ? 1 : 0;
}

int main() {
    int cut = 0;
    int a = 0;
    int b = 0;
    int c = 0;
    std::cin >> cut >> a >> b >> c;
    for (int x : {a, b, c}) {
        std::cout << x << " -> " << (predict(x, cut) == 1 ? "fine" : "needs check") << "\n";
    }
    return 0;
}
