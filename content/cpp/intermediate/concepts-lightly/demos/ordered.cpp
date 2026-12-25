#include <concepts>
#include <iostream>
#include <string>

template <typename T>
    requires std::totally_ordered<T>
T bigger(T a, T b) {
    if (a < b) {
        return b;
    }
    return a;
}

int main() {
    std::string e = "Edda";
    std::string k = "Kofi";
    std::cout << bigger(3, 8) << " " << bigger(e, k) << "\n";
    return 0;
}
