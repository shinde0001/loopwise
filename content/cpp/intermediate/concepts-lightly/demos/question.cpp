#include <concepts>
#include <iostream>
#include <string>

struct Car {
    int number = 0;
};

int main() {
    std::cout << std::integral<int> << " " << std::integral<double> << "\n";
    std::cout << std::totally_ordered<std::string> << " " << std::totally_ordered<Car> << "\n";
    return 0;
}
