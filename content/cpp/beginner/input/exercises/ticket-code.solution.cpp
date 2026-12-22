#include <iostream>

int main() {
    char section = ' ';
    int gate = 0;
    char dash = ' ';
    int car = 0;
    std::cin >> section >> gate >> dash >> car;

    std::cout << "Section " << section << "\n";
    std::cout << "Gate " << gate << "\n";
    std::cout << "Car " << car << "\n";
    return 0;
}
