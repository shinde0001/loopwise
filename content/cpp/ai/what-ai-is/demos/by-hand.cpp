#include <iostream>

int main() {
    const int cut = 12;
    const int shakes[] = {6, 8, 11, 12};
    for (int x : shakes) {
        std::cout << x << " -> " << (x < cut ? "fine" : "needs check") << "\n";
    }
    return 0;
}
