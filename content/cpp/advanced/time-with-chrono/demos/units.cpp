#include <chrono>
#include <iostream>

using namespace std::chrono_literals;

int main() {
    std::chrono::milliseconds a = 2s;
    std::chrono::seconds b = 3min;
    std::chrono::minutes c = 1h + 30min;
    std::cout << a.count() << " " << b.count() << " " << c.count() << "\n";
    std::cout << "longer: " << (100s > 1min) << "\n";
    return 0;
}
