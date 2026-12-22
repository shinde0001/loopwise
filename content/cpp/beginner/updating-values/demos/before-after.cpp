#include <iostream>

int main() {
    int first = 5;
    std::cout << first++ << "\n";
    std::cout << first << "\n";

    int second = 5;
    std::cout << ++second << "\n";
    std::cout << second << "\n";
    return 0;
}
