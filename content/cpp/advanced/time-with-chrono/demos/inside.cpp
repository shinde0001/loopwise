#include <chrono>
#include <iostream>
#include <ratio>

using namespace std::chrono_literals;

int main() {
    std::chrono::duration<int, std::ratio<3600>> shift = 8h;
    std::chrono::duration<int, std::ratio<1, 10>> tenths = 2s;
    std::cout << shift.count() << " " << tenths.count() << "\n";
    std::chrono::seconds back = shift;
    std::cout << back.count() << "\n";
    return 0;
}
