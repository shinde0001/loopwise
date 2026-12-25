#include <chrono>
#include <iostream>

int main() {
    int value = 0;
    while (std::cin >> value) {
        std::chrono::seconds left(value);
        auto h = std::chrono::duration_cast<std::chrono::hours>(left);
        left -= h;
        auto m = std::chrono::duration_cast<std::chrono::minutes>(left);
        left -= m;
        std::cout << h.count() << ":";
        if (m.count() < 10) {
            std::cout << "0";
        }
        std::cout << m.count() << ":";
        if (left.count() < 10) {
            std::cout << "0";
        }
        std::cout << left.count() << "\n";
    }
    return 0;
}
