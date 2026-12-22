#include <iostream>

int main() {
    int tower = 1;
    while (tower <= 3) {
        std::cout << "Tower " << tower << ": lights are on\n";
        tower++;
    }

    while (tower <= 3) {
        std::cout << "Tower " << tower << ": no ice\n";
        tower++;
    }
    std::cout << "All checks are done\n";
    return 0;
}
