#include <iostream>

template <typename T>
T bigger(T a, T b) {
    if (a < b) {
        return b;
    }
    return a;
}

int main() {
    std::cout << bigger<double>(3, 2.5) << "\n";
    std::cout << bigger<int>(2, 2.9) << "\n";
    return 0;
}
