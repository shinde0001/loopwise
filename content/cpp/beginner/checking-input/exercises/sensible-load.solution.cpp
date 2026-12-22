#include <iostream>

int main() {
    int load = 0;

    if (!(std::cin >> load)) {
        std::cout << "Not a number\n";
    } else if (load < 0 || load > 5000) {
        std::cout << "Check the scale\n";
    } else if (load > 2400) {
        std::cout << "Too heavy\n";
    } else {
        std::cout << "Load accepted\n";
    }

    return 0;
}
