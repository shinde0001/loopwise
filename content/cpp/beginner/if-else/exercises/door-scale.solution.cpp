#include <iostream>

int main() {
    int load = 0;
    std::cin >> load;

    if (load > 2400) {
        std::cout << "Too heavy\n";
    } else {
        std::cout << "Ready\n";
    }
    std::cout << "Checked\n";

    return 0;
}
