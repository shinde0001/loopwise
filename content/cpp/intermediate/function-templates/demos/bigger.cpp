#include <iostream>
#include <string>

template <typename T>
T bigger(T a, T b) {
    if (a < b) {
        return b;
    }
    return a;
}

int main() {
    std::cout << bigger(3, 8) << "\n";
    std::cout << bigger(2.5, 1.0) << "\n";
    std::string e = "Edda";
    std::string r = "Rafael";
    std::cout << bigger(e, r) << "\n";
    return 0;
}
