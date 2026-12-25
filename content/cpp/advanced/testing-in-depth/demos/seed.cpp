#include <iostream>
#include <random>

int main() {
    std::mt19937 first(42);
    std::mt19937 second(42);
    for (int i = 0; i < 3; i++) {
        std::cout << first() << " " << second() << "\n";
    }
    return 0;
}
