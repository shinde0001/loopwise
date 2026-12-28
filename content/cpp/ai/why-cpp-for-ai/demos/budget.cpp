#include <iostream>

int main() {
    const int pictures_per_second = 30;
    const int wrong = 1000 / pictures_per_second;
    const double right = 1000.0 / pictures_per_second;
    std::cout << "with int: " << wrong << " ms\n";
    std::cout << "with double: " << right << " ms\n";
    return 0;
}
