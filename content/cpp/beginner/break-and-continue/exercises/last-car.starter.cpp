#include <iostream>

int main() {
    int wind = 0;
    int cars = 0;

    while (std::cin >> wind) {
        cars++;
    }

    std::cout << "Cars: " << cars << "\n";
    return 0;
}
