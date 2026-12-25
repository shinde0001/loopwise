#include <iostream>

template <typename... Values>
bool all_inside(int low, int high, Values... values) {
    return ((values >= low && values <= high) && ...);
}

int main() {
    int low = 0;
    int high = 0;
    int a = 0;
    int b = 0;
    int c = 0;
    std::cin >> low >> high >> a >> b >> c;
    std::cout << "all inside: " << (all_inside(low, high, a, b, c) ? "yes" : "no") << "\n";
    std::cout << "first two inside: " << (all_inside(low, high, a, b) ? "yes" : "no") << "\n";
    return 0;
}
