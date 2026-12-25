#include <iostream>

template <typename T>
T bigger(T a, T b) {
    if (a < b) {
        return b;
    }
    return a;
}

int main() {
    std::cout << bigger(3, 2.5) << "\n";
    return 0;
}
