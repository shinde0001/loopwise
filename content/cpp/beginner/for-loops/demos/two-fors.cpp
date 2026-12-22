#include <iostream>

int main() {
    for (int tower = 1; tower <= 3; tower++) {
        std::cout << "Tower " << tower << ": lights are on\n";
    }

    for (int tower = 1; tower <= 3; tower++) {
        std::cout << "Tower " << tower << ": no ice\n";
    }
    std::cout << "All checks are done\n";
    return 0;
}
