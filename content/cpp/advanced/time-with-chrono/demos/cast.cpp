#include <chrono>
#include <iostream>

using namespace std::chrono_literals;

int main() {
    std::chrono::milliseconds wait = 1700ms;
    std::cout << std::chrono::duration_cast<std::chrono::seconds>(wait).count() << "\n";
    std::cout << std::chrono::round<std::chrono::seconds>(wait).count() << "\n";
    std::cout << std::chrono::ceil<std::chrono::seconds>(wait).count() << "\n";
    std::chrono::duration<double> exact = wait;
    std::cout << exact.count() << "\n";
    return 0;
}
